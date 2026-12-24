package com.abowarner.pro;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Vor allem anderen: War die App hier schon einmal offen? (KaufPlugin, ab 2.2.1)
        KaufPlugin.merkeVorherigeNutzung(this);
        // Eigene Plugins der App (Texterkennung auf dem Gerät, "Per Foto einlesen").
        registerPlugin(TextErkennungPlugin.class);
        // Eigenes Plugin: In-App-Kauf "pro_unbegrenzt" über Google Play Billing.
        registerPlugin(KaufPlugin.class);
        // Eigenes Plugin: "Per E-Mail sichern" (Sicherungsdatei als Anhang ans Mailprogramm).
        registerPlugin(MailSicherungPlugin.class);
        // Eigenes Plugin: "App bewerten" öffnet nur die Seite der App bei Google Play.
        registerPlugin(StoreSeitePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
