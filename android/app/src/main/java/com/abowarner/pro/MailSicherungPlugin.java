package com.abowarner.pro;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Parcelable;

import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;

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

/**
 * "Per E-Mail sichern" (ab 2.2.0): übergibt die Sicherungsdatei als Anhang an ein
 * Mailprogramm des Geräts, Betreff und Text vorausgefüllt. Die App verschickt nichts
 * selbst und braucht dafür keine Berechtigung (kein INTERNET). Sichtbar gemacht werden
 * im Manifest nur Apps, die "mailto:" öffnen (<queries>, keine Berechtigung).
 *
 * Ergebnis: "uebergeben", sobald ein Mailprogramm geöffnet wurde, "abgebrochen", wenn
 * die Auswahl ohne App geschlossen wurde. Ob die Mail danach verschickt oder verworfen
 * wird, meldet Android nicht.
 */
@CapacitorPlugin(name = "MailSicherung")
public class MailSicherungPlugin extends Plugin {

    private boolean laeuft = false;
    private boolean verlassen = false;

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
        if (ziele.size() == 1) {
            start = ziele.get(0);
        } else {
            start = Intent.createChooser(ziele.remove(0), auswahlTitel);
            start.putExtra(Intent.EXTRA_INITIAL_INTENTS, ziele.toArray(new Parcelable[0]));
        }
        laeuft = true;
        verlassen = false;
        try {
            startActivityForResult(call, start, "mailZurueck");
        } catch (ActivityNotFoundException e) {
            laeuft = false;
            call.reject("Kein Mailprogramm", "KEIN_MAILPROGRAMM");
        }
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
        if (call == null) return;
        // Wurde die App verlassen (Mailprogramm geöffnet), gilt die Datei als übergeben.
        // Nur die geschlossene Auswahl ohne App zählt als Abbruch.
        boolean uebergeben = verlassen || result.getResultCode() == Activity.RESULT_OK;
        laeuft = false;
        verlassen = false;
        JSObject ergebnis = new JSObject();
        ergebnis.put("ergebnis", uebergeben ? "uebergeben" : "abgebrochen");
        call.resolve(ergebnis);
    }

    @Override
    protected void handleOnStop() {
        super.handleOnStop();
        if (laeuft) verlassen = true;
    }
}
