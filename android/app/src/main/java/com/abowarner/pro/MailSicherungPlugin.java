package com.abowarner.pro;

import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.drawable.Drawable;
import android.net.Uri;
import android.os.Build;
import android.util.Base64;

import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.text.Collator;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * "Per E-Mail sichern", Android (ab 2.2.0 vc10): eigene Auswahl der Mail-Apps statt des
 * System-Teilen-Fensters.
 *
 * Bis vc9 bekam das System-Fenster je Mail-App einen Intent, der nur das Paket nannte. Hat eine
 * App zwei Ziele für ACTION_SEND (z.B. "Als Mail versenden" und "In der Cloud speichern"), kann
 * Android den Intent keinem Ziel zuordnen: Das Fenster zeigte dann "Android-System" mit einer
 * zweiten Auswahl. Und weil schon die Wahl einer App als Sicherung zählte, stand "Letzte
 * Sicherung: heute" da, bevor die Mail verschickt war.
 *
 * Jetzt:
 * - ziele(): alle Mail-Apps (sichtbar über <queries> "mailto:", keine Berechtigung), je App
 *   genau ein Ziel mit genauer Activity. Hat eine App mehrere Ziele für ACTION_SEND, wird das
 *   genommen, das auch "mailto:" öffnet (das ist das Verfassen einer Mail). Ist das nicht
 *   eindeutig, kommen ihre Ziele einzeln mit ihrer eigenen Beschriftung. Nie wird eines davon
 *   still ausgewählt.
 * - oeffne(): startet genau diese Activity mit Anhang, Betreff und Text. Lesbar ist der
 *   Anhang nur für dieses eine Paket (FileProvider, Leserecht). Ergebnis "zurueck", sobald der
 *   Nutzer zurückkommt. Ob die Mail verschickt wurde, meldet Android nicht: Das fragt die App.
 * Die App verschickt selbst nichts (kein INTERNET).
 */
@CapacitorPlugin(name = "MailSicherung")
public class MailSicherungPlugin extends Plugin {

    private static final int SYMBOL_PX = 96;
    private static final String TYP_JSON = "application/json";
    private static final String TYP_ALLE = "*/*";

    private boolean laeuft = false;

    /** Ein Ziel: genau eine Activity einer Mail-App. */
    static final class Ziel {
        final String paket;
        final String activity;
        final String typ;
        final ResolveInfo info;
        // true, wenn die App mehrere Ziele hat und dieses einzeln gezeigt wird.
        final boolean einzeln;

        Ziel(String paket, String activity, String typ, ResolveInfo info, boolean einzeln) {
            this.paket = paket;
            this.activity = activity;
            this.typ = typ;
            this.info = info;
            this.einzeln = einzeln;
        }
    }

    private List<ResolveInfo> frage(Intent intent) {
        PackageManager pm = getContext().getPackageManager();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            return pm.queryIntentActivities(intent, PackageManager.ResolveInfoFlags.of(0));
        }
        return pm.queryIntentActivities(intent, 0);
    }

    private List<ResolveInfo> sendeZiele(String paket, String typ) {
        Intent probe = new Intent(Intent.ACTION_SEND);
        probe.setType(typ);
        probe.setPackage(paket);
        return frage(probe);
    }

    /**
     * Alle Mail-Apps mit ihrem Ziel. Reine Auswahl-Logik siehe waehleZiele (ohne Android-Aufrufe
     * nachvollziehbar, Regeln wie in src/mailauswahl.js beschrieben).
     */
    private List<Ziel> mailZiele() {
        // Paket -> Activities, die "mailto:" öffnen.
        Map<String, Set<String>> mailto = new LinkedHashMap<>();
        for (ResolveInfo ri : frage(new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:")))) {
            if (ri.activityInfo == null) continue;
            String paket = ri.activityInfo.packageName;
            if (getContext().getPackageName().equals(paket)) continue;
            Set<String> namen = mailto.get(paket);
            if (namen == null) {
                namen = new HashSet<>();
                mailto.put(paket, namen);
            }
            namen.add(ri.activityInfo.name);
        }
        List<Ziel> ergebnis = new ArrayList<>();
        for (Map.Entry<String, Set<String>> app : mailto.entrySet()) {
            String paket = app.getKey();
            String typ = TYP_JSON;
            List<ResolveInfo> senden = sendeZiele(paket, typ);
            // Manche Mailprogramme nehmen nur allgemeine Anhänge an.
            if (senden.isEmpty()) {
                typ = TYP_ALLE;
                senden = sendeZiele(paket, typ);
            }
            // Ohne ACTION_SEND kann die App keinen Anhang übernehmen: nicht anbieten.
            if (senden.isEmpty()) continue;
            List<String> namen = new ArrayList<>();
            for (ResolveInfo ri : senden) namen.add(ri.activityInfo.name);
            List<Integer> gewaehlt = waehleZiele(namen, app.getValue());
            boolean einzeln = gewaehlt.size() > 1;
            for (int i : gewaehlt) {
                ResolveInfo ri = senden.get(i);
                ergebnis.add(new Ziel(paket, ri.activityInfo.name, typ, ri, einzeln));
            }
        }
        return ergebnis;
    }

    /**
     * Welche ACTION_SEND-Ziele einer App gezeigt werden (Indizes in sendeNamen):
     * - genau eines: dieses;
     * - mehrere, davon genau eines öffnet auch "mailto:": nur dieses (das Verfassen einer Mail);
     * - sonst alle einzeln (jedes doppelte nur einmal).
     */
    static List<Integer> waehleZiele(List<String> sendeNamen, Set<String> mailtoNamen) {
        List<Integer> eindeutig = new ArrayList<>();
        Set<String> gesehen = new HashSet<>();
        for (int i = 0; i < sendeNamen.size(); i++) {
            if (gesehen.add(sendeNamen.get(i))) eindeutig.add(i);
        }
        if (eindeutig.size() <= 1) return eindeutig;
        List<Integer> mail = new ArrayList<>();
        for (int i : eindeutig) {
            if (mailtoNamen.contains(sendeNamen.get(i))) mail.add(i);
        }
        return mail.size() == 1 ? mail : eindeutig;
    }

    private String symbol(Drawable bild) {
        if (bild == null) return "";
        try {
            Bitmap bitmap = Bitmap.createBitmap(SYMBOL_PX, SYMBOL_PX, Bitmap.Config.ARGB_8888);
            Canvas leinwand = new Canvas(bitmap);
            bild.setBounds(0, 0, SYMBOL_PX, SYMBOL_PX);
            bild.draw(leinwand);
            ByteArrayOutputStream aus = new ByteArrayOutputStream();
            bitmap.compress(Bitmap.CompressFormat.PNG, 100, aus);
            return "data:image/png;base64," + Base64.encodeToString(aus.toByteArray(), Base64.NO_WRAP);
        } catch (RuntimeException e) {
            return "";
        }
    }

    @PluginMethod
    public void ziele(PluginCall call) {
        PackageManager pm = getContext().getPackageManager();
        List<JSObject> liste = new ArrayList<>();
        for (Ziel ziel : mailZiele()) {
            JSObject eintrag = new JSObject();
            String appName = ziel.paket;
            Drawable appSymbol = null;
            try {
                ApplicationInfo ai = pm.getApplicationInfo(ziel.paket, 0);
                appName = String.valueOf(pm.getApplicationLabel(ai));
                appSymbol = pm.getApplicationIcon(ai);
            } catch (PackageManager.NameNotFoundException e) {
                // inzwischen deinstalliert: Paketname als Notbehelf
            }
            eintrag.put("paket", ziel.paket);
            eintrag.put("activity", ziel.activity);
            eintrag.put("typ", ziel.typ);
            eintrag.put("name", appName);
            if (ziel.einzeln) {
                // Eigene Beschriftung des Ziels (z.B. "Als Mail versenden"), Symbol des Ziels.
                eintrag.put("ziel", String.valueOf(ziel.info.loadLabel(pm)));
                eintrag.put("symbol", symbol(ziel.info.loadIcon(pm)));
            } else {
                eintrag.put("symbol", symbol(appSymbol));
            }
            liste.add(eintrag);
        }
        Collator sortierung = Collator.getInstance();
        liste.sort((a, b) -> {
            int c = sortierung.compare(a.getString("name", ""), b.getString("name", ""));
            return c != 0 ? c : sortierung.compare(a.getString("ziel", ""), b.getString("ziel", ""));
        });
        JSArray ziele = new JSArray();
        for (JSObject eintrag : liste) ziele.put(eintrag);
        JSObject ergebnis = new JSObject();
        ergebnis.put("ziele", ziele);
        call.resolve(ergebnis);
    }

    @PluginMethod
    public void oeffne(PluginCall call) {
        String paket = call.getString("paket", "");
        String activity = call.getString("activity", "");
        String dateiname = call.getString("dateiname", "");
        String betreff = call.getString("betreff", "");
        String text = call.getString("text", "");
        // Nur eine Datei direkt im Cache-Ordner der App, nie ein anderer Pfad.
        if (dateiname.isEmpty() || dateiname.contains("/") || dateiname.contains("\\") || dateiname.startsWith(".")) {
            call.reject("Ungültiger Dateiname", "DATEI");
            return;
        }
        if (laeuft) {
            call.reject("Läuft bereits", "LAEUFT");
            return;
        }
        // Nur ein Ziel, das ziele() gerade auch anbieten würde (keine beliebige Activity).
        Ziel gefunden = null;
        for (Ziel ziel : mailZiele()) {
            if (ziel.paket.equals(paket) && ziel.activity.equals(activity)) {
                gefunden = ziel;
                break;
            }
        }
        if (gefunden == null) {
            call.reject("Ziel nicht verfügbar", "NICHT_OEFFENBAR");
            return;
        }
        File datei = new File(getContext().getCacheDir(), dateiname);
        if (!datei.isFile()) {
            call.reject("Datei fehlt", "DATEI");
            return;
        }
        Uri uri;
        try {
            uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", datei);
        } catch (IllegalArgumentException e) {
            call.reject("Datei nicht freigebbar", "DATEI");
            return;
        }
        Intent intent = new Intent(Intent.ACTION_SEND);
        intent.setClassName(gefunden.paket, gefunden.activity);
        intent.setType(gefunden.typ);
        intent.putExtra(Intent.EXTRA_SUBJECT, betreff);
        intent.putExtra(Intent.EXTRA_TEXT, text);
        intent.putExtra(Intent.EXTRA_STREAM, uri);
        intent.setClipData(ClipData.newRawUri("", uri));
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        // Leserecht nur für dieses eine Paket.
        getContext().grantUriPermission(gefunden.paket, uri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
        laeuft = true;
        try {
            startActivityForResult(call, intent, "mailZurueck");
        } catch (ActivityNotFoundException | SecurityException e) {
            laeuft = false;
            call.reject("App lässt sich nicht öffnen", "NICHT_OEFFENBAR");
        }
    }

    @ActivityCallback
    private void mailZurueck(PluginCall call, ActivityResult result) {
        laeuft = false;
        if (call == null) return;
        JSObject ergebnis = new JSObject();
        ergebnis.put("ergebnis", "zurueck");
        call.resolve(ergebnis);
    }
}
