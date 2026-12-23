package com.abowarner.pro;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * "App bewerten" (ab 2.2.0): öffnet nur die Seite der App bei Google Play, zuerst über
 * market:// (Play-Store-App), ersatzweise über die Webadresse im Browser. Keine Bibliothek,
 * keine Berechtigung (startActivity braucht kein <queries>), nichts wird übertragen; die
 * App erfährt nicht, ob bewertet wird. Die Adressen stehen fest hier (immer die Store-App
 * com.abowarner.pro, auch im Testpaket mit Endung .test).
 *
 * Ergebnis: { geoeffnet: true|false }. false nur, wenn keine der beiden Adressen
 * geöffnet werden konnte; dann zeigt die App eine kurze Meldung.
 */
@CapacitorPlugin(name = "StoreSeite")
public class StoreSeitePlugin extends Plugin {
    static final String STORE_APP = "market://details?id=com.abowarner.pro";
    static final String STORE_WEB = "https://play.google.com/store/apps/details?id=com.abowarner.pro";

    @PluginMethod
    public void oeffnen(PluginCall call) {
        JSObject ergebnis = new JSObject();
        ergebnis.put("geoeffnet", versuche(STORE_APP) || versuche(STORE_WEB));
        call.resolve(ergebnis);
    }

    private boolean versuche(String adresse) {
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(adresse));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            return true;
        } catch (ActivityNotFoundException | SecurityException e) {
            return false;
        }
    }
}
