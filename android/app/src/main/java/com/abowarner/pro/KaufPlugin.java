package com.abowarner.pro;

import android.app.Activity;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Kostenlos + Pro (ab 2.1.0): In-App-Kauf "pro_unbegrenzt" direkt über Google
 * Play Billing (Bibliothek von Google, kein fremder Dienst, kein eigener Server).
 * Die Bibliothek spricht über das Gerät mit der Play-Store-App.
 *
 * Datenschutz: Die Bibliothek bringt einen Google-Protokolldienst mit, der
 * Diagnosedaten senden würde und dafür die Internet-Berechtigung einträgt. Die
 * App entfernt diese Berechtigung wieder (AndroidManifest.xml, tools:node="remove");
 * aus der App heraus kann der Dienst deshalb nichts senden.
 *
 * Methoden (Rückgaben siehe src/pro.js):
 *   status()           Kauf aktiv (true/false, null = unbekannt) + erstes Installationsdatum
 *                      + kaufTest (true nur im Kauf-Test-Build, siehe build.gradle AWP_KAUF_TEST)
 *   produkt()          Preis aus Google Play
 *   kaufe()            Kauf starten
 *   wiederherstellen() Käufe neu abfragen
 * Ereignis "kaufGeaendert": Kauf kam außerhalb des Kauf-Dialogs an (z.B. ausstehende
 * Zahlung wurde bestätigt).
 *
 * Erstattungen: Google meldet sie auf dem Gerät nicht ausdrücklich (erstattete Käufe
 * fehlen nur in der Abfrage, genau wie bei einem anderen Konto). Deshalb meldet dieses
 * Plugin nie "widerrufen"; die App nimmt Pro auf Android nie weg (src/pro.js).
 */
@CapacitorPlugin(name = "Kauf")
public class KaufPlugin extends Plugin implements PurchasesUpdatedListener {

    static final String PRODUKT_ID = "pro_unbegrenzt";

    private BillingClient client;
    // Wartende Aufrufe, bis die Verbindung zum Play Store steht.
    private final List<Runnable> wartend = new ArrayList<>();
    private final List<Fehlerfall> fehlerBeiAbbruch = new ArrayList<>();
    private boolean verbindet = false;
    // Laufender Kauf (höchstens einer).
    private PluginCall kaufAufruf;
    // Kauf-Fenster von Google wurde geöffnet (für die Prüfung beim Zurückkehren).
    private boolean kaufFensterOffen = false;
    // Kommt nach dem Schließen des Kauf-Fensters keine Antwort von Google, wird der
    // Kauf nach dieser Zeit über die Kaufabfrage abgeschlossen, damit der Dialog
    // nie hängen bleibt.
    private static final long NACHFRAGE_NACH_MS = 3000;
    private final Handler haupt = new Handler(Looper.getMainLooper());

    interface Fehlerfall {
        void fehler(BillingResult ergebnis);
    }

    @Override
    public void load() {
        client = BillingClient.newBuilder(getContext())
            .setListener(this)
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .enableAutoServiceReconnection()
            .build();
    }

    @Override
    protected void handleOnDestroy() {
        if (client != null) client.endConnection();
    }

    // Führt aufgabe aus, sobald die Verbindung steht; sonst fehler.
    private synchronized void mitVerbindung(Runnable aufgabe, Fehlerfall fehler) {
        if (client.isReady()) {
            aufgabe.run();
            return;
        }
        wartend.add(aufgabe);
        fehlerBeiAbbruch.add(fehler);
        if (verbindet) return;
        verbindet = true;
        client.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(BillingResult ergebnis) {
                List<Runnable> aufgaben;
                List<Fehlerfall> fehlerfaelle;
                synchronized (KaufPlugin.this) {
                    verbindet = false;
                    aufgaben = new ArrayList<>(wartend);
                    fehlerfaelle = new ArrayList<>(fehlerBeiAbbruch);
                    wartend.clear();
                    fehlerBeiAbbruch.clear();
                }
                if (ergebnis.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                    for (Runnable r : aufgaben) r.run();
                } else {
                    for (Fehlerfall f : fehlerfaelle) f.fehler(ergebnis);
                }
            }

            @Override
            public void onBillingServiceDisconnected() {
                // enableAutoServiceReconnection verbindet beim nächsten Aufruf neu.
            }
        });
    }

    private long ersteInstallation() {
        try {
            PackageManager pm = getContext().getPackageManager();
            PackageInfo info;
            if (Build.VERSION.SDK_INT >= 33) {
                info = pm.getPackageInfo(getContext().getPackageName(), PackageManager.PackageInfoFlags.of(0));
            } else {
                info = pm.getPackageInfo(getContext().getPackageName(), 0);
            }
            return info.firstInstallTime;
        } catch (Exception e) {
            return 0;
        }
    }

    private static boolean enthaeltPro(Purchase kauf) {
        List<Purchase.Product> produkte = kauf.getProductsList();
        if (produkte == null) return false;
        for (Purchase.Product produkt : produkte) {
            if (PRODUKT_ID.equals(produkt.getProductId())) return true;
        }
        return false;
    }

    private static boolean istPro(Purchase kauf) {
        return enthaeltPro(kauf) && kauf.getPurchaseState() == Purchase.PurchaseState.PURCHASED;
    }

    // Google erstattet Käufe automatisch, die nicht innerhalb von 3 Tagen bestätigt werden.
    private void bestaetige(Purchase kauf) {
        if (kauf.isAcknowledged() || kauf.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
        AcknowledgePurchaseParams params = AcknowledgePurchaseParams.newBuilder().setPurchaseToken(kauf.getPurchaseToken()).build();
        client.acknowledgePurchase(params, ergebnis -> {
            // Schlägt es fehl, wird es beim nächsten Start erneut versucht (status()).
        });
    }

    // Callback: Boolean.TRUE/FALSE, oder null wenn unbekannt.
    interface KaufAntwort {
        void antwort(Boolean aktiv);
    }

    private void frageKaeufe(KaufAntwort antwort) {
        mitVerbindung(() -> {
            QueryPurchasesParams params = QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build();
            client.queryPurchasesAsync(params, (ergebnis, kaeufe) -> {
                if (ergebnis.getResponseCode() != BillingClient.BillingResponseCode.OK || kaeufe == null) {
                    antwort.antwort(null);
                    return;
                }
                boolean aktiv = false;
                for (Purchase kauf : kaeufe) {
                    if (istPro(kauf)) {
                        aktiv = true;
                        bestaetige(kauf);
                    }
                }
                antwort.antwort(aktiv);
            });
        }, ergebnis -> antwort.antwort(null));
    }

    @PluginMethod
    public void status(PluginCall call) {
        final long erste = ersteInstallation();
        frageKaeufe(aktiv -> {
            JSObject antwort = new JSObject();
            antwort.put("ersteInstallation", erste);
            antwort.put("kaufAktiv", aktiv == null ? JSObject.NULL : aktiv);
            // Nur im Kauf-Test-Build true (beim Bauen gesetzt, nie im Code fest).
            antwort.put("kaufTest", BuildConfig.KAUF_TEST);
            call.resolve(antwort);
        });
    }

    @PluginMethod
    public void wiederherstellen(PluginCall call) {
        frageKaeufe(aktiv -> {
            if (aktiv == null) {
                call.reject("Google Play nicht erreichbar", "NICHT_ERREICHBAR");
                return;
            }
            JSObject antwort = new JSObject();
            antwort.put("kaufAktiv", aktiv);
            antwort.put("widerrufen", false);
            call.resolve(antwort);
        });
    }

    private interface ProduktAntwort {
        void antwort(ProductDetails produkt, BillingResult ergebnis);
    }

    private void ladeProdukt(ProduktAntwort antwort) {
        mitVerbindung(() -> {
            QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(
                    QueryProductDetailsParams.Product.newBuilder()
                        .setProductId(PRODUKT_ID)
                        .setProductType(BillingClient.ProductType.INAPP)
                        .build()))
                .build();
            client.queryProductDetailsAsync(params, (ergebnis, resultat) -> {
                ProductDetails produkt = null;
                if (ergebnis.getResponseCode() == BillingClient.BillingResponseCode.OK && resultat != null) {
                    for (ProductDetails p : resultat.getProductDetailsList()) {
                        if (PRODUKT_ID.equals(p.getProductId())) produkt = p;
                    }
                }
                antwort.antwort(produkt, ergebnis);
            });
        }, ergebnis -> antwort.antwort(null, ergebnis));
    }

    // Grundpreis des Einmalprodukts (Angebot ohne Angebots-ID); gibt es nur Aktionsangebote, das erste.
    private static ProductDetails.OneTimePurchaseOfferDetails grundangebot(ProductDetails produkt) {
        if (produkt == null) return null;
        List<ProductDetails.OneTimePurchaseOfferDetails> angebote = produkt.getOneTimePurchaseOfferDetailsList();
        if (angebote == null || angebote.isEmpty()) return null;
        for (ProductDetails.OneTimePurchaseOfferDetails angebot : angebote) {
            if (angebot.getOfferId() == null) return angebot;
        }
        return angebote.get(0);
    }

    @PluginMethod
    public void produkt(PluginCall call) {
        ladeProdukt((produkt, ergebnis) -> {
            ProductDetails.OneTimePurchaseOfferDetails angebot = grundangebot(produkt);
            if (angebot == null) {
                call.reject("Preis nicht ladbar", "NICHT_ERREICHBAR");
                return;
            }
            JSObject antwort = new JSObject();
            antwort.put("preis", angebot.getFormattedPrice());
            call.resolve(antwort);
        });
    }

    @PluginMethod
    public void kaufe(PluginCall call) {
        synchronized (this) {
            if (kaufAufruf != null) {
                JSObject antwort = new JSObject();
                antwort.put("ergebnis", "fehler");
                call.resolve(antwort);
                return;
            }
            kaufAufruf = call;
        }
        ladeProdukt((produkt, ergebnis) -> {
            ProductDetails.OneTimePurchaseOfferDetails angebot = grundangebot(produkt);
            Activity activity = getActivity();
            if (angebot == null || activity == null) {
                beendeKauf("fehler");
                return;
            }
            BillingFlowParams.ProductDetailsParams teil = BillingFlowParams.ProductDetailsParams.newBuilder()
                .setProductDetails(produkt)
                .setOfferToken(angebot.getOfferToken())
                .build();
            BillingFlowParams params = BillingFlowParams.newBuilder()
                .setProductDetailsParamsList(Collections.singletonList(teil))
                .build();
            activity.runOnUiThread(() -> {
                BillingResult start = client.launchBillingFlow(activity, params);
                int code = start.getResponseCode();
                if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
                    beendeKauf("gekauft");
                } else if (code != BillingClient.BillingResponseCode.OK) {
                    beendeKauf("fehler");
                } else {
                    // OK: Ergebnis kommt über onPurchasesUpdated (Rückfall: handleOnResume).
                    synchronized (KaufPlugin.this) {
                        kaufFensterOffen = kaufAufruf != null;
                    }
                }
            });
        });
    }

    private void beendeKauf(String ergebnis) {
        PluginCall call;
        synchronized (this) {
            call = kaufAufruf;
            kaufAufruf = null;
            kaufFensterOffen = false;
        }
        if (call == null) return;
        JSObject antwort = new JSObject();
        antwort.put("ergebnis", ergebnis);
        call.resolve(antwort);
    }

    // Zurück in der App, nachdem Googles Kauf-Fenster offen war. Normalerweise ist der
    // Kauf dann schon über onPurchasesUpdated abgeschlossen. Falls nicht, nach kurzer
    // Wartezeit selbst nachfragen: gekauft / ausstehend / sonst Fehler. Kommt die
    // Antwort von Google später doch noch, meldet onPurchasesUpdated sie als Ereignis.
    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        synchronized (this) {
            if (kaufAufruf == null || !kaufFensterOffen) return;
        }
        haupt.postDelayed(() -> {
            synchronized (KaufPlugin.this) {
                if (kaufAufruf == null || !kaufFensterOffen) return;
            }
            fragePro((gekauft, ausstehend) -> {
                if (gekauft) beendeKauf("gekauft");
                else if (ausstehend) beendeKauf("ausstehend");
                else beendeKauf("fehler");
            });
        }, NACHFRAGE_NACH_MS);
    }

    private interface ProStand {
        void stand(boolean gekauft, boolean ausstehend);
    }

    // Wie frageKaeufe, unterscheidet aber zusätzlich "ausstehend"; bei Fehler beides false.
    private void fragePro(ProStand antwort) {
        mitVerbindung(() -> {
            QueryPurchasesParams params = QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build();
            client.queryPurchasesAsync(params, (ergebnis, kaeufe) -> {
                boolean gekauft = false;
                boolean ausstehend = false;
                if (ergebnis.getResponseCode() == BillingClient.BillingResponseCode.OK && kaeufe != null) {
                    for (Purchase kauf : kaeufe) {
                        if (!enthaeltPro(kauf)) continue;
                        if (kauf.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                            gekauft = true;
                            bestaetige(kauf);
                        } else if (kauf.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                            ausstehend = true;
                        }
                    }
                }
                antwort.stand(gekauft, ausstehend);
            });
        }, ergebnis -> antwort.stand(false, false));
    }

    @Override
    public void onPurchasesUpdated(BillingResult ergebnis, List<Purchase> kaeufe) {
        int code = ergebnis.getResponseCode();
        boolean gekauft = false;
        boolean ausstehend = false;
        if (code == BillingClient.BillingResponseCode.OK && kaeufe != null) {
            for (Purchase kauf : kaeufe) {
                if (!enthaeltPro(kauf)) continue;
                if (kauf.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                    gekauft = true;
                    bestaetige(kauf);
                } else if (kauf.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                    ausstehend = true;
                }
            }
        }
        boolean warImDialog;
        synchronized (this) {
            warImDialog = kaufAufruf != null;
        }
        if (warImDialog) {
            if (gekauft || code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) beendeKauf("gekauft");
            else if (ausstehend) beendeKauf("ausstehend");
            else if (code == BillingClient.BillingResponseCode.USER_CANCELED) beendeKauf("abgebrochen");
            else beendeKauf("fehler");
        } else if (gekauft) {
            // z.B. ausstehende Zahlung wurde bestätigt, während die App offen ist.
            JSObject daten = new JSObject();
            daten.put("kaufAktiv", true);
            daten.put("widerrufen", false);
            notifyListeners("kaufGeaendert", daten);
        }
    }
}
