package com.abowarner.pro;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.ActivityNotFoundException;
import android.content.BroadcastReceiver;
import android.content.ClipData;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.Parcelable;

import androidx.activity.result.ActivityResult;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import androidx.core.content.IntentCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

/**
 * "Per E-Mail sichern" (ab 2.2.0): übergibt die Sicherungsdatei als Anhang an ein
 * Mailprogramm des Geräts, Betreff und Text vorausgefüllt. Die App verschickt nichts
 * selbst und braucht dafür keine Berechtigung (kein INTERNET). Sichtbar gemacht werden
 * im Manifest nur Apps, die "mailto:" öffnen (<queries>, keine Berechtigung).
 *
 * Ergebnis: "uebergeben", sobald ein Mailprogramm geöffnet wurde, "abgebrochen", wenn
 * die Auswahl ohne App geschlossen wurde. Ob die Mail danach verschickt oder verworfen
 * wird, meldet Android nicht.
 *
 * Ab 2.2.0 (Prüfbericht Runde 1, Fund 9): Bei mehreren Mailprogrammen zählt nur, was
 * Android als gewählt meldet (EXTRA_CHOSEN_COMPONENT über einen PendingIntent an einen
 * nicht exportierten Empfänger, nur für diesen einen Aufruf, danach abgemeldet). Home-Taste
 * oder Bildschirm aus bei offener Auswahl zählen also nicht mehr. Bei nur einem
 * Mailprogramm öffnet es sich direkt, ohne Auswahl; der Start gilt dann als gewählt.
 * Kommt die Meldung erst nach der Rückkehr in die App an, wartet das Ergebnis kurz auf sie.
 */
@CapacitorPlugin(name = "MailSicherung")
public class MailSicherungPlugin extends Plugin {

    private static final String AKTION_GEWAEHLT = ".MAIL_APP_GEWAEHLT";
    private static final String EXTRA_KENNUNG = "kennung";
    // So lange wartet das Ergebnis nach der Rückkehr höchstens auf die Meldung "gewählt".
    private static final long WARTEN_AUF_MELDUNG_MS = 1500;

    private boolean laeuft = false;
    private boolean gewaehlt = false;
    private String kennung = null;
    private BroadcastReceiver empfaenger = null;
    // Nach der Rückkehr, solange noch auf die Meldung gewartet wird.
    private PluginCall wartenderAufruf = null;
    private Runnable wartenEnde = null;
    private final Handler haupt = new Handler(Looper.getMainLooper());

    private List<ResolveInfo> mailApps() {
        Intent probe = new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:"));
        PackageManager pm = getContext().getPackageManager();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            return pm.queryIntentActivities(probe, PackageManager.ResolveInfoFlags.of(0));
        }
        return pm.queryIntentActivities(probe, 0);
    }

    @PluginMethod
    public void verfuegbar(PluginCall call) {
        JSObject ergebnis = new JSObject();
        ergebnis.put("verfuegbar", !mailApps().isEmpty());
        call.resolve(ergebnis);
    }

    @PluginMethod
    public void sende(PluginCall call) {
        String dateiname = call.getString("dateiname", "");
        String betreff = call.getString("betreff", "");
        String text = call.getString("text", "");
        String auswahlTitel = call.getString("auswahlTitel", betreff);
        // Nur eine Datei direkt im Cache-Ordner der App, nie ein anderer Pfad.
        if (dateiname.isEmpty() || dateiname.contains("/") || dateiname.contains("\\") || dateiname.startsWith(".")) {
            call.reject("Ungültiger Dateiname", "DATEI");
            return;
        }
        if (laeuft) {
            call.reject("Läuft bereits", "LAEUFT");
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

        PackageManager pm = getContext().getPackageManager();
        Set<String> pakete = new LinkedHashSet<>();
        for (ResolveInfo app : mailApps()) {
            if (app.activityInfo != null) pakete.add(app.activityInfo.packageName);
        }
        List<Intent> ziele = new ArrayList<>();
        for (String paket : pakete) {
            Intent ziel = mailIntent(paket, "application/json", uri, betreff, text);
            // Manche Mailprogramme nehmen nur allgemeine Anhänge an.
            if (ziel.resolveActivity(pm) == null) ziel = mailIntent(paket, "*/*", uri, betreff, text);
            if (ziel.resolveActivity(pm) == null) continue;
            getContext().grantUriPermission(paket, uri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
            ziele.add(ziel);
        }
        if (ziele.isEmpty()) {
            call.reject("Kein Mailprogramm", "KEIN_MAILPROGRAMM");
            return;
        }

        Intent start;
        gewaehlt = false;
        if (ziele.size() == 1) {
            // Nur ein Mailprogramm: direkt öffnen, ohne Auswahl. Der Start gilt als gewählt.
            start = ziele.get(0);
            gewaehlt = true;
        } else {
            kennung = UUID.randomUUID().toString();
            meldeEmpfaengerAn();
            start = Intent.createChooser(ziele.remove(0), auswahlTitel, gewaehltMeldung(kennung).getIntentSender());
            start.putExtra(Intent.EXTRA_INITIAL_INTENTS, ziele.toArray(new Parcelable[0]));
        }
        laeuft = true;
        try {
            startActivityForResult(call, start, "mailZurueck");
        } catch (ActivityNotFoundException e) {
            raeumeAuf();
            call.reject("Kein Mailprogramm", "KEIN_MAILPROGRAMM");
        }
    }

    // PendingIntent für die Meldung "gewählt": ausdrücklich nur an diese App (Paket gesetzt),
    // veränderbar, damit Android EXTRA_CHOSEN_COMPONENT eintragen kann.
    private PendingIntent gewaehltMeldung(String kennungDesAufrufs) {
        Context context = getContext();
        Intent meldung = new Intent(context.getPackageName() + AKTION_GEWAEHLT);
        meldung.setPackage(context.getPackageName());
        meldung.putExtra(EXTRA_KENNUNG, kennungDesAufrufs);
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) flags |= PendingIntent.FLAG_MUTABLE;
        return PendingIntent.getBroadcast(context, 0, meldung, flags);
    }

    // Nicht exportiert (ab Android 13 RECEIVER_NOT_EXPORTED; darunter schützt ContextCompat
    // mit der App-eigenen Signatur-Berechtigung, die androidx.core ohnehin mitbringt).
    // Zusätzlich zählt nur eine Meldung mit der Kennung dieses Aufrufs.
    private void meldeEmpfaengerAn() {
        meldeEmpfaengerAb();
        empfaenger = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                if (intent == null || kennung == null || !kennung.equals(intent.getStringExtra(EXTRA_KENNUNG))) return;
                ComponentName app = IntentCompat.getParcelableExtra(intent, Intent.EXTRA_CHOSEN_COMPONENT, ComponentName.class);
                if (app == null) return;
                gewaehlt = true;
                // Wartet das Ergebnis schon (Meldung kam nach der Rückkehr): jetzt abschließen.
                if (wartenderAufruf != null) schliesseAb(wartenderAufruf, true);
            }
        };
        ContextCompat.registerReceiver(getContext(), empfaenger,
            new IntentFilter(getContext().getPackageName() + AKTION_GEWAEHLT), ContextCompat.RECEIVER_NOT_EXPORTED);
    }

    private void meldeEmpfaengerAb() {
        if (empfaenger == null) return;
        try {
            getContext().unregisterReceiver(empfaenger);
        } catch (IllegalArgumentException e) {
            // war schon abgemeldet
        }
        empfaenger = null;
    }

    private void raeumeAuf() {
        if (wartenEnde != null) haupt.removeCallbacks(wartenEnde);
        wartenEnde = null;
        wartenderAufruf = null;
        meldeEmpfaengerAb();
        kennung = null;
        gewaehlt = false;
        laeuft = false;
    }

    private void schliesseAb(PluginCall call, boolean uebergeben) {
        raeumeAuf();
        JSObject ergebnis = new JSObject();
        ergebnis.put("ergebnis", uebergeben ? "uebergeben" : "abgebrochen");
        call.resolve(ergebnis);
    }

    private static Intent mailIntent(String paket, String typ, Uri uri, String betreff, String text) {
        Intent intent = new Intent(Intent.ACTION_SEND);
        intent.setType(typ);
        intent.setPackage(paket);
        intent.putExtra(Intent.EXTRA_SUBJECT, betreff);
        intent.putExtra(Intent.EXTRA_TEXT, text);
        intent.putExtra(Intent.EXTRA_STREAM, uri);
        intent.setClipData(ClipData.newRawUri("", uri));
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        return intent;
    }

    @ActivityCallback
    private void mailZurueck(PluginCall call, ActivityResult result) {
        if (call == null) {
            raeumeAuf();
            return;
        }
        // Übergeben nur, wenn ein Mailprogramm gewählt (oder als einziges direkt gestartet)
        // wurde oder es selbst "OK" meldet. Das bloße Verlassen der App zählt nicht.
        if (gewaehlt || result.getResultCode() == Activity.RESULT_OK) {
            schliesseAb(call, true);
            return;
        }
        if (empfaenger == null) {
            schliesseAb(call, false);
            return;
        }
        // Die Meldung "gewählt" kann nach der Rückkehr eintreffen: kurz auf sie warten.
        wartenderAufruf = call;
        wartenEnde = () -> {
            if (wartenderAufruf != null) schliesseAb(wartenderAufruf, gewaehlt);
        };
        haupt.postDelayed(wartenEnde, WARTEN_AUF_MELDUNG_MS);
    }

    @Override
    protected void handleOnDestroy() {
        meldeEmpfaengerAb();
        super.handleOnDestroy();
    }
}
