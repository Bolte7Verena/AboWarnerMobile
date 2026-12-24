package com.abowarner.pro;

import android.app.Activity;
import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.provider.Settings;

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

import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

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
 *   installation()     Angaben zur Installation, sofort und ohne Play Store: erste Installation,
 *                      letzte Aktualisierung, altdaten, vorherBenutzt (alle vier vom
 *                      allerersten Start ab 2.2.1, festgehalten = true), kaufTest
 *                      (true nur im Kauf-Test-Build, siehe build.gradle AWP_KAUF_TEST)
 *   status()           Kauf aktiv (true/false, null = unbekannt) + Angaben wie installation()
 *                      + laufzeit (ms seit dem Einschalten) und neustarts (-1 = unbekannt),
 *                      unabhängig von Datum und Uhrzeit, für die Zählung fehlender Käufe
 *   produkt()          Preis aus Google Play
 *   kaufe()            Kauf starten
 *   wiederherstellen() Käufe neu abfragen ("ausstehend": Zahlung läuft noch)
 * Ereignis "kaufGeaendert": Kauf kam außerhalb des Kauf-Dialogs an (z.B. ausstehende
 * Zahlung wurde bestätigt, auch während die App im Hintergrund lag).
 *
 * Regel (ab 2.2.1): Pro gibt es nur für einen Kauf, den Google mit dem Zustand PURCHASED
 * liefert. "Gehört dir schon" (ITEM_ALREADY_OWNED) kommt auch bei einer noch nicht
 * bezahlten Zahlung (PENDING) und schaltet deshalb nie selbst frei, siehe pruefeVorhandenenKauf.
 *
 * Erstattungen: Google meldet sie auf dem Gerät nicht ausdrücklich (erstattete Käufe
 * fehlen nur in der Abfrage, genau wie bei einem anderen Konto). Deshalb meldet dieses
 * Plugin nie "widerrufen"; wann ein fehlender Kauf Pro beendet, regelt src/pro.js.
 */
@CapacitorPlugin(name = "Kauf")
public class KaufPlugin extends Plugin implements PurchasesUpdatedListener {

    static final String PRODUKT_ID = "pro_unbegrenzt";

    private volatile BillingClient client;
    // Wartende Aufrufe, bis die Verbindung zum Play Store steht.
    private final List<Wartender> wartend = new ArrayList<>();
    private boolean verbindet = false;
    // Nummer des laufenden Verbindungsversuchs: Antworten älterer Versuche zählen nicht mehr.
    private int versuchNr = 0;
    private Runnable versuchFrist;
    private static final int VERBINDUNGS_VERSUCHE = 2;
    private static final long VERSUCH_FRIST_MS = 5000;
    private static final long NEUER_VERSUCH_NACH_MS = 500;
    // Jede Abfrage ist spätestens dann beantwortet, auch wenn Google nie antwortet
    // (kürzer als das Zeitlimit von 15 s in src/pro.js).
    private static final long ABFRAGE_FRIST_MS = 14000;
    // Kaufbestätigung an Google: Wiederholungen, solange die App läuft. Danach beim
    // nächsten Zurückkehren in die App und bei jedem Start.
    private static final long[] BESTAETIGUNG_NOCHMAL_NACH_MS = { 2000, 10000, 60000 };
    private final Set<String> bestaetigungLaeuft = new HashSet<>();
    // Erste Abfrage beim Start gestellt? Vorher fragt das Zurückkehren nicht selbst nach.
    private boolean statusGefragt = false;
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
        void fehler();
    }

    private static final class Wartender {
        final Runnable aufgabe;
        final Fehlerfall fehler;

        Wartender(Runnable aufgabe, Fehlerfall fehler) {
            this.aufgabe = aufgabe;
            this.fehler = fehler;
        }
    }

    // Sorgt dafür, dass eine Abfrage genau einmal beantwortet wird (Antwort, Fehler oder Frist).
    private static final class Einmal {
        private boolean vergeben = false;

        synchronized boolean nimm() {
            if (vergeben) return false;
            vergeben = true;
            return true;
        }
    }

    @Override
    public void load() {
        client = neuerClient();
    }

    private BillingClient neuerClient() {
        return BillingClient.newBuilder(getContext())
            .setListener(this)
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .enableAutoServiceReconnection()
            .build();
    }

    @Override
    protected void handleOnDestroy() {
        haupt.removeCallbacksAndMessages(null);
        if (client != null) client.endConnection();
    }

    // Führt aufgabe aus, sobald die Verbindung steht; sonst fehler. Genau eins von beiden.
    private void mitVerbindung(Runnable aufgabe, Fehlerfall fehler) {
        boolean bereit;
        synchronized (this) {
            bereit = client.isReady();
            if (!bereit) {
                wartend.add(new Wartender(aufgabe, fehler));
                if (verbindet) return;
                verbindet = true;
            }
        }
        if (bereit) aufgabe.run();
        else verbinde(1);
    }

    private void verbinde(int versuch) {
        final BillingClient ziel;
        final int nr;
        final Runnable frist;
        synchronized (this) {
            nr = ++versuchNr;
            ziel = client;
            frist = () -> versuchGescheitert(ziel, nr, versuch, true);
            versuchFrist = frist;
        }
        haupt.postDelayed(frist, VERSUCH_FRIST_MS);
        try {
            ziel.startConnection(new BillingClientStateListener() {
                @Override
                public void onBillingSetupFinished(BillingResult ergebnis) {
                    int code = ergebnis.getResponseCode();
                    if (code == BillingClient.BillingResponseCode.OK) {
                        verbindungFertig(ziel, true);
                    } else if (code == BillingClient.BillingResponseCode.DEVELOPER_ERROR) {
                        // "Verbindet gerade schon" (Googles Bibliothek verbindet selbst neu):
                        // auf diese Verbindung warten, die Frist läuft weiter.
                        return;
                    } else {
                        boolean vorhanden = code != BillingClient.BillingResponseCode.BILLING_UNAVAILABLE
                            && code != BillingClient.BillingResponseCode.FEATURE_NOT_SUPPORTED;
                        // Kein Play Store auf dem Gerät: ein zweiter Versuch ändert nichts.
                        versuchGescheitert(ziel, nr, vorhanden ? versuch : VERBINDUNGS_VERSUCHE, false);
                    }
                }

                @Override
                public void onBillingServiceDisconnected() {
                    // Während des Aufbaus: neuer Versuch. Später abgerissen: Der Versuch ist
                    // dann schon abgeschlossen, der nächste Aufruf verbindet neu.
                    versuchGescheitert(ziel, nr, versuch, false);
                }
            });
        } catch (RuntimeException e) {
            versuchGescheitert(ziel, nr, versuch, true);
        }
    }

    private void versuchGescheitert(BillingClient ziel, int nr, int versuch, boolean haengt) {
        BillingClient alt = null;
        synchronized (this) {
            if (!verbindet || ziel != client || nr != versuchNr) return;
            versuchNr++; // weitere Meldungen dieses Versuchs zählen nicht mehr
            haupt.removeCallbacks(versuchFrist);
            if (haengt) {
                // Der alte Client bleibt sonst in "verbindet gerade" stecken.
                alt = client;
                client = neuerClient();
            }
        }
        if (alt != null) {
            try {
                alt.endConnection();
            } catch (RuntimeException e) {
                // schon beendet
            }
        }
        if (versuch < VERBINDUNGS_VERSUCHE) {
            haupt.postDelayed(() -> {
                synchronized (KaufPlugin.this) {
                    if (!verbindet) return; // inzwischen doch verbunden
                }
                verbinde(versuch + 1);
            }, NEUER_VERSUCH_NACH_MS);
        } else {
            synchronized (this) {
                ziel = client;
            }
            verbindungFertig(ziel, false);
        }
    }

    private void verbindungFertig(BillingClient ziel, boolean ok) {
        List<Wartender> alle;
        synchronized (this) {
            if (!verbindet || ziel != client) return;
            verbindet = false;
            versuchNr++;
            haupt.removeCallbacks(versuchFrist);
            alle = new ArrayList<>(wartend);
            wartend.clear();
        }
        for (Wartender w : alle) {
            if (ok) w.aufgabe.run();
            else w.fehler.fehler();
        }
    }

    // Der allererste Start ab 2.2.1, einmal festgehalten und danach nie mehr geändert: Welche Spuren
    // einer älteren Version lagen auf dem Gerät, bevor diese App etwas geschrieben hat? Welche Zeiten
    // nannte Android? Bricht die App ab, bevor über Pro entschieden ist, oder kommt vorher das
    // nächste Update, zählt weiter dieser erste Start. Die Notiz liegt außerhalb der
    // Google-Sicherung (sie gilt nur für diese Installation); "App-Daten löschen" entfernt sie.
    private static final String NOTIZ_DATEI = "erster-start-221";

    static final class ErsterStart {
        boolean vorherBenutzt = false;
        boolean altdaten = false;
        long erste = 0;
        long letzte = 0;
        boolean festgehalten = false;
    }

    private static ErsterStart ersterStart;

    // Vor dem Start der WebView aufrufen (MainActivity). Nur einmal je App-Prozess, danach hat
    // dieser Start den Ordner der WebView selbst angelegt.
    static synchronized void merkeErstenStart(Context context) {
        if (ersterStart != null) return;
        ErsterStart start = null;
        try {
            start = liesNotiz(new File(context.getNoBackupFilesDir(), NOTIZ_DATEI));
        } catch (RuntimeException e) {
            // wie "keine Notiz"
        }
        if (start == null) {
            start = new ErsterStart();
            try {
                // 2.1.0 und neuer legen beim Start sofort einen Pro-Stand an. Gibt es ihn, sagen die
                // übrigen Spuren nichts über eine ältere Version (src/pro.js, pruefeHerkunft).
                File daten = context.getFilesDir();
                if (!new File(daten, "pro-status.json").exists()) {
                    start.altdaten = hatAboDatei(daten);
                    start.vorherBenutzt = new File(context.getApplicationInfo().dataDir, "app_webview").exists();
                }
            } catch (RuntimeException e) {
                // im Zweifel keine Spur
                start.altdaten = false;
                start.vorherBenutzt = false;
            }
            try {
                PackageInfo info = paketInfo(context);
                start.erste = info.firstInstallTime;
                start.letzte = info.lastUpdateTime;
            } catch (Exception e) {
                // 0 = unbekannt
            }
            start.festgehalten = schreibeNotiz(context, start);
        }
        ersterStart = start;
    }

    // Einträge einer älteren Version: abos.json, ab 2.0.2 auch die Sicherheitskopie (src/speicher.js).
    private static boolean hatAboDatei(File ordner) {
        String[] namen = ordner.list();
        if (namen == null) return false;
        for (String name : namen) {
            if (name.startsWith("abos") && name.endsWith(".json")) return true;
        }
        return false;
    }

    // Eine Zeile: 2;altdaten;vorherBenutzt;erste;letzte;ende – null, wenn es sie nicht gibt oder sie unvollständig ist.
    private static ErsterStart liesNotiz(File datei) {
        if (!datei.exists()) return null;
        try (BufferedReader leser = new BufferedReader(new InputStreamReader(new FileInputStream(datei), StandardCharsets.UTF_8))) {
            String zeile = leser.readLine();
            String[] teile = zeile == null ? new String[0] : zeile.split(";");
            if (teile.length != 6 || !"2".equals(teile[0]) || !"ende".equals(teile[5])) return null;
            ErsterStart start = new ErsterStart();
            start.altdaten = "ja".equals(teile[1]);
            start.vorherBenutzt = "ja".equals(teile[2]);
            start.erste = Long.parseLong(teile[3]);
            start.letzte = Long.parseLong(teile[4]);
            start.festgehalten = true;
            return start;
        } catch (IOException | RuntimeException e) {
            return null;
        }
    }

    // Erst in eine zweite Datei, bis auf den Speicher geschrieben, dann umbenannt: nie halb fertig.
    private static boolean schreibeNotiz(Context context, ErsterStart start) {
        try {
            File ordner = context.getNoBackupFilesDir();
            File neu = new File(ordner, NOTIZ_DATEI + ".neu");
            try (FileOutputStream aus = new FileOutputStream(neu)) {
                String zeile = "2;" + (start.altdaten ? "ja" : "nein") + ";" + (start.vorherBenutzt ? "ja" : "nein") + ";" + start.erste + ";" + start.letzte + ";ende\n";
                aus.write(zeile.getBytes(StandardCharsets.UTF_8));
                aus.getFD().sync();
            }
            File ziel = new File(ordner, NOTIZ_DATEI);
            // Eine beschädigte Notiz notfalls erst entfernen.
            return neu.renameTo(ziel) || (ziel.delete() && neu.renameTo(ziel));
        } catch (IOException | RuntimeException e) {
            return false;
        }
    }

    // Angaben für die Frage "War vorher eine ältere Version da?" (src/pro.js, pruefeHerkunft).
    // Android setzt bei einer frischen Installation beide Zeiten auf denselben Wert und ändert
    // bei einem Update nur lastUpdateTime (AOSP, ScanPackageUtils.scanPackageOnly).
    private void schreibeInstallation(JSObject antwort) {
        merkeErstenStart(getContext());
        ErsterStart start = ersterStart;
        long erste = start.erste;
        long letzte = start.letzte;
        if (erste <= 0 || letzte <= 0) {
            try {
                PackageInfo info = paketInfo(getContext());
                erste = info.firstInstallTime;
                letzte = info.lastUpdateTime;
            } catch (Exception e) {
                // 0 = unbekannt
            }
        }
        antwort.put("ersteInstallation", erste);
        antwort.put("letzteAktualisierung", letzte);
        antwort.put("altdaten", start.altdaten);
        antwort.put("vorherBenutzt", start.vorherBenutzt);
        antwort.put("festgehalten", start.festgehalten);
        // Nur im Kauf-Test-Build true (beim Bauen gesetzt, nie im Code fest).
        antwort.put("kaufTest", BuildConfig.KAUF_TEST);
    }

    // elapsedRealtime läuft auch im Ruhezustand weiter und lässt sich vom Nutzer nicht verstellen.
    private void schreibeMesspunkt(JSObject antwort) {
        int neustarts = -1;
        try {
            neustarts = Settings.Global.getInt(getContext().getContentResolver(), Settings.Global.BOOT_COUNT, -1);
        } catch (RuntimeException e) {
            // unbekannt
        }
        antwort.put("laufzeit", SystemClock.elapsedRealtime());
        antwort.put("neustarts", neustarts);
    }

    private static PackageInfo paketInfo(Context context) throws PackageManager.NameNotFoundException {
        PackageManager pm = context.getPackageManager();
        if (Build.VERSION.SDK_INT >= 33) {
            return pm.getPackageInfo(context.getPackageName(), PackageManager.PackageInfoFlags.of(0));
        }
        return pm.getPackageInfo(context.getPackageName(), 0);
    }

    private static boolean enthaeltPro(Purchase kauf) {
        List<Purchase.Product> produkte = kauf.getProductsList();
        if (produkte == null) return false;
        for (Purchase.Product produkt : produkte) {
            if (PRODUKT_ID.equals(produkt.getProductId())) return true;
        }
        return false;
    }

    // Google erstattet Käufe automatisch, die nicht innerhalb von 3 Tagen bestätigt werden.
    private void bestaetige(Purchase kauf) {
        if (kauf.isAcknowledged() || kauf.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
        String token = kauf.getPurchaseToken();
        synchronized (this) {
            if (!bestaetigungLaeuft.add(token)) return; // läuft schon
        }
        versucheBestaetigung(token, 0);
    }

    private void versucheBestaetigung(String token, int versuch) {
        Einmal einmal = new Einmal();
        Runnable frist = () -> {
            if (einmal.nimm()) bestaetigungGescheitert(token, versuch);
        };
        haupt.postDelayed(frist, ABFRAGE_FRIST_MS);
        mitVerbindung(() -> {
            AcknowledgePurchaseParams params = AcknowledgePurchaseParams.newBuilder().setPurchaseToken(token).build();
            client.acknowledgePurchase(params, ergebnis -> {
                if (!einmal.nimm()) return;
                haupt.removeCallbacks(frist);
                if (ergebnis.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                    synchronized (KaufPlugin.this) {
                        bestaetigungLaeuft.remove(token);
                    }
                } else {
                    bestaetigungGescheitert(token, versuch);
                }
            });
        }, () -> {
            if (!einmal.nimm()) return;
            haupt.removeCallbacks(frist);
            bestaetigungGescheitert(token, versuch);
        });
    }

    private void bestaetigungGescheitert(String token, int versuch) {
        if (versuch < BESTAETIGUNG_NOCHMAL_NACH_MS.length) {
            haupt.postDelayed(() -> versucheBestaetigung(token, versuch + 1), BESTAETIGUNG_NOCHMAL_NACH_MS[versuch]);
        } else {
            // Vorerst aufgeben: Das Zurückkehren in die App und jeder Start versuchen es erneut.
            synchronized (this) {
                bestaetigungLaeuft.remove(token);
            }
        }
    }

    // Stand des Kaufs laut Google. bekannt = false: Abfrage gescheitert, dann ist nichts belegt.
    static final class Stand {
        final boolean bekannt;
        final boolean gekauft;
        final boolean ausstehend;

        Stand(boolean bekannt, boolean gekauft, boolean ausstehend) {
            this.bekannt = bekannt;
            this.gekauft = gekauft;
            this.ausstehend = ausstehend;
        }
    }

    private static final Stand UNBEKANNT = new Stand(false, false, false);

    interface StandAntwort {
        void stand(Stand stand);
    }

    // Einzige Stelle, die aus Googles Käufen "gekauft" ableitet: nur beim Zustand PURCHASED.
    private Stand werteKaeufeAus(List<Purchase> kaeufe) {
        boolean gekauft = false;
        boolean ausstehend = false;
        for (Purchase kauf : kaeufe) {
            if (!enthaeltPro(kauf)) continue;
            if (kauf.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                gekauft = true;
                bestaetige(kauf);
            } else if (kauf.getPurchaseState() == Purchase.PurchaseState.PENDING) {
                ausstehend = true;
            }
        }
        return new Stand(true, gekauft, ausstehend && !gekauft);
    }

    // Käufe bei Google abfragen. Antwortet genau einmal, spätestens nach ABFRAGE_FRIST_MS.
    private void frageStand(StandAntwort antwort) {
        Einmal einmal = new Einmal();
        Runnable frist = () -> {
            if (einmal.nimm()) antwort.stand(UNBEKANNT);
        };
        haupt.postDelayed(frist, ABFRAGE_FRIST_MS);
        mitVerbindung(() -> {
            QueryPurchasesParams params = QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build();
            client.queryPurchasesAsync(params, (ergebnis, kaeufe) -> {
                boolean ok = ergebnis.getResponseCode() == BillingClient.BillingResponseCode.OK && kaeufe != null;
                Stand stand = ok ? werteKaeufeAus(kaeufe) : UNBEKANNT;
                if (!einmal.nimm()) {
                    // Antwort kam nach der Frist: einen gefundenen Kauf trotzdem melden.
                    if (stand.gekauft) meldeKauf();
                    return;
                }
                haupt.removeCallbacks(frist);
                antwort.stand(stand);
            });
        }, () -> {
            if (!einmal.nimm()) return;
            haupt.removeCallbacks(frist);
            antwort.stand(UNBEKANNT);
        });
    }

    // Kauf außerhalb des Kauf-Dialogs gefunden (nur nach Zustand PURCHASED aufrufen).
    private void meldeKauf() {
        JSObject daten = new JSObject();
        daten.put("kaufAktiv", true);
        daten.put("widerrufen", false);
        notifyListeners("kaufGeaendert", daten);
    }

    @PluginMethod
    public void installation(PluginCall call) {
        JSObject antwort = new JSObject();
        schreibeInstallation(antwort);
        call.resolve(antwort);
    }

    @PluginMethod
    public void status(PluginCall call) {
        statusGefragt = true;
        frageStand(stand -> {
            JSObject antwort = new JSObject();
            schreibeInstallation(antwort);
            schreibeMesspunkt(antwort);
            antwort.put("kaufAktiv", stand.bekannt ? (Object) stand.gekauft : JSObject.NULL);
            call.resolve(antwort);
        });
    }

    @PluginMethod
    public void wiederherstellen(PluginCall call) {
        frageStand(stand -> {
            if (!stand.bekannt) {
                call.reject("Google Play nicht erreichbar", "NICHT_ERREICHBAR");
                return;
            }
            JSObject antwort = new JSObject();
            antwort.put("kaufAktiv", stand.gekauft);
            antwort.put("ausstehend", stand.ausstehend);
            antwort.put("widerrufen", false);
            call.resolve(antwort);
        });
    }

    private interface ProduktAntwort {
        void antwort(ProductDetails produkt);
    }

    // Antwortet genau einmal, null = nicht ladbar.
    private void ladeProdukt(ProduktAntwort antwort) {
        Einmal einmal = new Einmal();
        Runnable frist = () -> {
            if (einmal.nimm()) antwort.antwort(null);
        };
        haupt.postDelayed(frist, ABFRAGE_FRIST_MS);
        mitVerbindung(() -> {
            QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(Collections.singletonList(
                    QueryProductDetailsParams.Product.newBuilder()
                        .setProductId(PRODUKT_ID)
                        .setProductType(BillingClient.ProductType.INAPP)
                        .build()))
                .build();
            client.queryProductDetailsAsync(params, (ergebnis, resultat) -> {
                if (!einmal.nimm()) return;
                haupt.removeCallbacks(frist);
                ProductDetails produkt = null;
                if (ergebnis.getResponseCode() == BillingClient.BillingResponseCode.OK && resultat != null) {
                    for (ProductDetails p : resultat.getProductDetailsList()) {
                        if (PRODUKT_ID.equals(p.getProductId())) produkt = p;
                    }
                }
                antwort.antwort(produkt);
            });
        }, () -> {
            if (!einmal.nimm()) return;
            haupt.removeCallbacks(frist);
            antwort.antwort(null);
        });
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
        ladeProdukt(produkt -> {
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
        ladeProdukt(produkt -> {
            ProductDetails.OneTimePurchaseOfferDetails angebot = grundangebot(produkt);
            Activity activity = getActivity();
            if (angebot == null || activity == null) {
                beendeKauf(call, "fehler");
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
                    pruefeVorhandenenKauf(call);
                } else if (code != BillingClient.BillingResponseCode.OK) {
                    beendeKauf(call, "fehler");
                } else {
                    // OK: Ergebnis kommt über onPurchasesUpdated (Rückfall: handleOnResume).
                    synchronized (KaufPlugin.this) {
                        kaufFensterOffen = kaufAufruf != null;
                    }
                }
            });
        });
    }

    // Google meldet "gehört dir schon" (ITEM_ALREADY_OWNED). Das gilt auch für eine Zahlung,
    // die noch aussteht. Deshalb erst die Käufe abfragen; nur PURCHASED zählt als gekauft.
    // Abfrage gescheitert oder kein Kauf gefunden: "ungeprueft", kein Pro.
    private void pruefeVorhandenenKauf(PluginCall call) {
        frageStand(stand -> beendeKauf(call, stand.gekauft ? "gekauft" : stand.ausstehend ? "ausstehend" : "ungeprueft"));
    }

    // Beendet genau diesen Kaufversuch. Späte Antworten zu einem schon beendeten Versuch
    // treffen nie einen neueren; ein dabei gefundener Kauf wird als Ereignis gemeldet.
    private void beendeKauf(PluginCall call, String ergebnis) {
        boolean offen;
        synchronized (this) {
            offen = kaufAufruf != null && kaufAufruf == call;
            if (offen) {
                kaufAufruf = null;
                kaufFensterOffen = false;
            }
        }
        if (!offen) {
            if ("gekauft".equals(ergebnis)) meldeKauf();
            return;
        }
        JSObject antwort = new JSObject();
        antwort.put("ergebnis", ergebnis);
        call.resolve(antwort);
    }

    // Zurück in der App.
    // - Googles Kauf-Fenster war offen: Normalerweise ist der Kauf dann schon über
    //   onPurchasesUpdated abgeschlossen. Falls nicht, nach kurzer Wartezeit selbst
    //   nachfragen, damit der Dialog nie hängen bleibt.
    // - Sonst (ab 2.2.1): Käufe neu abfragen. Eine inzwischen bezahlte Zahlung schaltet Pro
    //   ohne Neustart frei, und eine gescheiterte Kaufbestätigung wird wiederholt.
    @Override
    protected void handleOnResume() {
        super.handleOnResume();
        final PluginCall offen;
        synchronized (this) {
            offen = kaufAufruf;
            if (offen != null && !kaufFensterOffen) return;
        }
        if (offen == null) {
            if (!statusGefragt) return; // App-Start: status() fragt gleich selbst
            frageStand(stand -> {
                if (stand.gekauft) meldeKauf();
            });
            return;
        }
        haupt.postDelayed(() -> {
            synchronized (KaufPlugin.this) {
                if (kaufAufruf != offen || !kaufFensterOffen) return;
            }
            frageStand(stand -> beendeKauf(offen, stand.gekauft ? "gekauft" : stand.ausstehend ? "ausstehend" : "fehler"));
        }, NACHFRAGE_NACH_MS);
    }

    @Override
    public void onPurchasesUpdated(BillingResult ergebnis, List<Purchase> kaeufe) {
        int code = ergebnis.getResponseCode();
        Stand stand = code == BillingClient.BillingResponseCode.OK && kaeufe != null ? werteKaeufeAus(kaeufe) : UNBEKANNT;
        PluginCall offen;
        synchronized (this) {
            offen = kaufAufruf;
        }
        if (offen == null) {
            // z.B. ausstehende Zahlung wurde bestätigt, während die App offen ist.
            if (stand.gekauft) meldeKauf();
        } else if (stand.gekauft) {
            beendeKauf(offen, "gekauft");
        } else if (stand.ausstehend) {
            beendeKauf(offen, "ausstehend");
        } else if (code == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) {
            pruefeVorhandenenKauf(offen);
        } else if (code == BillingClient.BillingResponseCode.USER_CANCELED) {
            beendeKauf(offen, "abgebrochen");
        } else {
            beendeKauf(offen, "fehler");
        }
    }
}
