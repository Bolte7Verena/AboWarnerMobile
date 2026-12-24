package com.android.billingclient.api;
import java.util.*;
/** Nachgebauter Play Store. Verhalten je Verbindungsversuch über "aufbau" (letzter Eintrag gilt weiter):
 *  ok | kein (kein Play Store) | fehler | reisst (Verbindung reißt beim Aufbau ab) | stumm (keine Antwort)
 *  | selbst (reißt ab, Googles Bibliothek verbindet kurz darauf selbst; ein eigener Versuch bekommt "verbindet schon")
 *  | doppelt (Antwort kommt zweimal, danach reißt sie ab) */
public class BillingClient {
    public static List<String> aufbau = new ArrayList<>();
    public static int abfrage = 0, produktCode = 0, start = 0;
    public static List<Integer> ackCodes = new ArrayList<>();
    public static boolean produktDa = true, abfrageStumm = false, ackStumm = false;
    public static List<Purchase> kaeufe = new ArrayList<>();
    public static List<String> log = new ArrayList<>();
    public static List<PurchasesResponseListener> spaet = new ArrayList<>();
    public static PurchasesUpdatedListener L;
    public static BillingClientStateListener letzterAufbau;
    public static BillingClient aktuell;
    boolean ready, verbindetSelbst, beendet;
    static final android.os.Handler H = new android.os.Handler(null);
    public static void zuruecksetzen() {
        aufbau = new ArrayList<>(List.of("ok")); abfrage = 0; produktCode = 0; start = 0; ackCodes = new ArrayList<>();
        produktDa = true; abfrageStumm = false; ackStumm = false; kaeufe = new ArrayList<>(); log.clear(); spaet.clear();
    }
    public static long zahl(String s) { return log.stream().filter(x -> x.startsWith(s)).count(); }
    public static Builder newBuilder(android.content.Context c) { return new Builder(); }
    public static final class Builder {
        public Builder setListener(PurchasesUpdatedListener l) { L = l; return this; }
        public Builder enablePendingPurchases(PendingPurchasesParams p) { return this; }
        public Builder enableAutoServiceReconnection() { return this; }
        public BillingClient build() { return aktuell = new BillingClient(); }
    }
    public boolean isReady() { return ready && !beendet; }
    public void reisseAb() { ready = false; letzterAufbau.onBillingServiceDisconnected(); }
    public void endConnection() { beendet = true; ready = false; }
    public void startConnection(BillingClientStateListener l) {
        if (beendet) throw new IllegalStateException("Client ist beendet");
        log.add("VERBINDE");
        letzterAufbau = l;
        if (verbindetSelbst) { l.onBillingSetupFinished(new BillingResult(5)); return; }
        String v = aufbau.size() > 1 ? aufbau.remove(0) : aufbau.get(0);
        switch (v) {
            case "ok": ready = true; l.onBillingSetupFinished(new BillingResult(0)); break;
            case "doppelt": ready = true; l.onBillingSetupFinished(new BillingResult(0)); l.onBillingSetupFinished(new BillingResult(0)); ready = false; l.onBillingServiceDisconnected(); break;
            case "kein": l.onBillingSetupFinished(new BillingResult(3)); break;
            case "fehler": l.onBillingSetupFinished(new BillingResult(2)); break;
            case "reisst": l.onBillingServiceDisconnected(); break;
            case "selbst": verbindetSelbst = true; l.onBillingServiceDisconnected();
                H.postDelayed(() -> { verbindetSelbst = false; ready = true; l.onBillingSetupFinished(new BillingResult(0)); }, 1500); break;
            default: break; // stumm
        }
    }
    public BillingResult launchBillingFlow(android.app.Activity a, BillingFlowParams p) { log.add("KAUFFENSTER"); return new BillingResult(start); }
    public void queryPurchasesAsync(QueryPurchasesParams p, PurchasesResponseListener l) {
        log.add("abfrage:" + p.t);
        if (abfrageStumm) { spaet.add(l); return; }
        l.onQueryPurchasesResponse(new BillingResult(abfrage), abfrage == 0 ? new ArrayList<>(kaeufe) : new ArrayList<>());
    }
    public void queryProductDetailsAsync(QueryProductDetailsParams p, ProductDetailsResponseListener l) {
        log.add("produkt:" + p.l.get(0).id + "/" + p.l.get(0).t);
        QueryProductDetailsResult r = new QueryProductDetailsResult();
        if (produktDa && produktCode == 0) { ProductDetails d = new ProductDetails(); d.id = p.l.get(0).id; r.l.add(d); }
        l.onProductDetailsResponse(new BillingResult(produktCode), r);
    }
    public void acknowledgePurchase(AcknowledgePurchaseParams p, AcknowledgePurchaseResponseListener l) {
        log.add("BESTAETIGE");
        if (ackStumm) return;
        int code = ackCodes.isEmpty() ? 0 : ackCodes.size() > 1 ? ackCodes.remove(0) : ackCodes.get(0);
        if (code == 0) for (Purchase k : kaeufe) k.ack = true;
        l.onAcknowledgePurchaseResponse(new BillingResult(code));
    }
}
