package com.abowarner.pro;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // Eigene Plugins der App (Texterkennung auf dem Gerät, "Per Foto einlesen").
        registerPlugin(TextErkennungPlugin.class);
        // Eigenes Plugin: In-App-Kauf "pro_unbegrenzt" über Google Play Billing.
        registerPlugin(KaufPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
