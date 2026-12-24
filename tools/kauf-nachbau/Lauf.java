import android.content.Context;
import android.content.pm.PackageInfo;
import android.os.Handler;
import com.abowarner.pro.KaufPlugin;
import com.android.billingclient.api.*;
import com.getcapacitor.PluginCall;
import java.lang.reflect.*;
import java.nio.file.*;
import java.util.*;

/** Kauf-Plugin (gebaute Klasse) gegen den nachgebauten Play Store. Start: tools/pruefen-kauf.mjs */
public class Lauf {
    static class K extends KaufPlugin { void zurueck() { handleOnResume(); } void ende() { handleOnDestroy(); } }
    static K p;
    static int ok = 0, nein = 0;
    static final int PURCHASED = 1, PENDING = 2, ALREADY = 7;
    static void neu() { Handler.leeren(); BillingClient.zuruecksetzen(); start(); }
    static void start() { p = new K(); p.load(); }
    static PluginCall s() { PluginCall c = new PluginCall(); p.status(c); return c; }
    static PluginCall k() { PluginCall c = new PluginCall(); p.kaufe(c); return c; }
    static PluginCall w() { PluginCall c = new PluginCall(); p.wiederherstellen(c); return c; }
    static PluginCall pr() { PluginCall c = new PluginCall(); p.produkt(c); return c; }
    static PluginCall in() { PluginCall c = new PluginCall(); p.installation(c); return c; }
    static Field feld;
    static Method merke;
    // Neuer App-Prozess: MainActivity ruft merkeErstenStart als Erstes auf.
    static void prozess(long erste, long letzte) throws Exception { PackageInfo.erste = erste; PackageInfo.letzte = letzte; feld.set(null, null); merke.invoke(null, new Context()); }
    static Purchase kauf(int z) { return new Purchase("pro_unbegrenzt", z, false); }
    static void google(int code, Purchase... x) { BillingClient.L.onPurchasesUpdated(new BillingResult(code), code == 0 ? List.of(x) : null); }
    static boolean hat(PluginCall c, String t) { return c.antworten == 1 && c.r.contains(t); }
    static void z(String name, boolean gut, PluginCall... c) {
        if (gut) ok++; else nein++;
        StringBuilder b = new StringBuilder();
        for (PluginCall x : c) b.append(" ").append(x.r).append("x").append(x.antworten);
        System.out.println((gut ? "ok     " : "FEHLER ") + name + (gut ? "" : "  =>" + b + " " + BillingClient.log + " " + p.ev));
    }

    public static void main(String[] a) throws Exception {
        PluginCall c, d, e;
        // ---- Grundfälle ----
        neu(); c = s(); z("kein Kauf: kaufAktiv false, kaufTest aus", hat(c, "kaufAktiv=false") && c.r.contains("kaufTest=false"), c);
        neu(); c = pr(); z("Preis vom Store, Produkt pro_unbegrenzt als Einmalkauf", hat(c, "4,99") && BillingClient.log.contains("produkt:pro_unbegrenzt/inapp"), c);
        neu(); BillingClient.produktDa = false; c = pr(); d = k(); z("Produkt fehlt: kein Preis, Kauf fehler", hat(c, "REJECT") && hat(d, "ergebnis=fehler"), c, d);
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("kein")); c = s(); d = pr(); e = k(); PluginCall f = w();
        z("kein Play Store: sofort beantwortet, kein Pro", hat(c, "kaufAktiv=null") && hat(d, "REJECT") && hat(e, "ergebnis=fehler") && hat(f, "REJECT"), c, d, e, f);
        neu(); BillingClient.abfrage = 12; c = s(); d = w(); z("Kaufabfrage scheitert: unbekannt, kein Pro", hat(c, "kaufAktiv=null") && hat(d, "REJECT"), c, d);
        neu(); c = k(); BillingClient.kaeufe.add(kauf(PURCHASED)); google(0, BillingClient.kaeufe.get(0)); z("Kauf: gekauft und bei Google bestätigt", hat(c, "ergebnis=gekauft") && BillingClient.kaeufe.get(0).ack, c);
        neu(); c = k(); google(1); z("Abbruch", hat(c, "abgebrochen"), c);
        neu(); c = k(); google(6); z("Karte abgelehnt / Fehler", hat(c, "ergebnis=fehler"), c);
        neu(); BillingClient.kaeufe.add(kauf(PURCHASED)); c = s(); d = w(); z("neues Handy, gleiches Konto: gefunden", hat(c, "kaufAktiv=true") && hat(d, "kaufAktiv=true"), c, d);
        neu(); BillingClient.kaeufe.add(new Purchase("etwas_anderes", PURCHASED, false)); c = s(); z("fremdes Produkt zählt nicht", hat(c, "kaufAktiv=false"), c);
        neu(); c = k(); d = k(); z("zweiter Kauf während der erste läuft: fehler, erster offen", c.antworten == 0 && hat(d, "ergebnis=fehler"), c, d);

        // ---- K1: "gehört dir schon" ----
        neu(); c = k(); BillingClient.kaeufe.add(kauf(PENDING)); google(0, BillingClient.kaeufe.get(0)); d = s(); BillingClient.start = ALREADY; e = k();
        z("K1 ausstehend, dann nochmal Kaufen (Antwort sofort): ausstehend, kein Pro", hat(c, "ausstehend") && hat(d, "kaufAktiv=false") && hat(e, "ergebnis=ausstehend") && p.ev.isEmpty(), c, d, e);
        neu(); BillingClient.kaeufe.add(kauf(PENDING)); c = k(); google(ALREADY); z("K1 dasselbe über onPurchasesUpdated: ausstehend", hat(c, "ergebnis=ausstehend") && p.ev.isEmpty(), c);
        for (int weg = 0; weg < 2; weg++) {
            String n = weg == 0 ? "sofort" : "onPurchasesUpdated";
            neu(); BillingClient.kaeufe.add(kauf(PURCHASED)); if (weg == 0) BillingClient.start = ALREADY; c = k(); if (weg == 1) google(ALREADY);
            z("K1 wirklich gekauft (" + n + "): gekauft und bestätigt", hat(c, "ergebnis=gekauft") && BillingClient.kaeufe.get(0).ack, c);
            neu(); BillingClient.kaeufe.add(kauf(PENDING)); BillingClient.abfrage = 12; if (weg == 0) BillingClient.start = ALREADY; c = k(); if (weg == 1) google(ALREADY);
            z("K1 Abfrage scheitert (" + n + "): ungeprueft, kein Pro", hat(c, "ergebnis=ungeprueft") && p.ev.isEmpty(), c);
            neu(); if (weg == 0) BillingClient.start = ALREADY; c = k(); if (weg == 1) google(ALREADY);
            z("K1 Google findet keinen Kauf (" + n + "): ungeprueft, kein Pro", hat(c, "ergebnis=ungeprueft"), c);
            neu(); BillingClient.abfrageStumm = true; if (weg == 0) BillingClient.start = ALREADY; c = k(); if (weg == 1) google(ALREADY); boolean vorher = c.antworten == 0; Handler.vor(20000);
            z("K1 Abfrage antwortet nie (" + n + "): nach der Frist ungeprueft", vorher && hat(c, "ergebnis=ungeprueft"), c);
        }
        neu(); BillingClient.kaeufe.add(new Purchase("pro_unbegrenzt", 0, false)); BillingClient.start = ALREADY; c = k(); z("K1 Zustand unbekannt (0): kein Pro", hat(c, "ungeprueft"), c);
        neu(); BillingClient.kaeufe.add(kauf(PENDING)); c = w(); z("K1 Käufe wiederherstellen bei offener Zahlung: ausstehend, kein Pro", hat(c, "ausstehend=true") && c.r.contains("kaufAktiv=false"), c);
        neu(); BillingClient.abfrageStumm = true; BillingClient.start = ALREADY; c = k(); Handler.vor(20000); BillingClient.start = 0; d = k(); BillingClient.spaet.get(0).onQueryPurchasesResponse(new BillingResult(0), List.of(kauf(PENDING)));
        z("K1 späte Antwort zum alten Versuch beendet den neuen Kauf nicht", c.antworten == 1 && d.antworten == 0 && p.ev.isEmpty(), c, d);

        // ---- K2: Zurückkehren ----
        neu(); s(); c = k(); BillingClient.kaeufe.add(kauf(PENDING)); google(0, BillingClient.kaeufe.get(0)); p.zurueck(); boolean still = p.ev.isEmpty(); BillingClient.kaeufe.set(0, kauf(PURCHASED)); p.zurueck();
        z("K2 ausstehend, dann bezahlt, App nur im Hintergrund: Rückkehr meldet den Kauf und bestätigt ihn", hat(c, "ausstehend") && still && p.ev.size() == 1 && p.ev.get(0).contains("kaufAktiv=true") && BillingClient.kaeufe.get(0).ack, c);
        neu(); s(); p.zurueck(); z("K2 Rückkehr ohne Kauf: nichts gemeldet", p.ev.isEmpty());
        neu(); s(); BillingClient.abfrage = 12; BillingClient.kaeufe.add(kauf(PURCHASED)); p.zurueck(); boolean nichts = p.ev.isEmpty(); BillingClient.abfrage = 0; p.zurueck(); z("K2 Rückkehr ohne Verbindung: nichts; nächste Rückkehr: Kauf", nichts && p.ev.size() == 1);
        neu(); s(); google(0, kauf(PURCHASED)); z("Zahlung bestätigt bei offener App: gemeldet", p.ev.size() == 1);
        neu(); p.zurueck(); z("App-Start: Rückkehr fragt nicht doppelt", BillingClient.zahl("abfrage") == 0);
        neu(); c = k(); p.zurueck(); Handler.vor(3000); z("Google antwortet nach dem Kauf-Fenster nie: nach 3 s fehler", hat(c, "ergebnis=fehler"), c);
        neu(); BillingClient.kaeufe.add(kauf(PENDING)); c = k(); p.zurueck(); Handler.vor(3000); z("dasselbe, Zahlung ausstehend", hat(c, "ausstehend"), c);
        neu(); BillingClient.kaeufe.add(kauf(PURCHASED)); c = k(); p.zurueck(); google(0, BillingClient.kaeufe.get(0)); Handler.vor(20000); z("Antwort und Rückfall: genau eine Antwort", hat(c, "ergebnis=gekauft"), c);
        neu(); c = k(); p.zurueck(); google(1); d = k(); Handler.vor(3000); z("Rückfall des alten Kaufs trifft den neuen nicht", hat(c, "abgebrochen") && d.antworten == 0, c, d);

        // ---- K3: Verbindung ----
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("reisst", "ok")); BillingClient.kaeufe.add(kauf(PURCHASED)); c = s(); d = w(); e = pr(); Handler.vor(600);
        z("K3 Verbindung reißt beim Aufbau ab: neuer Versuch, alle Wartenden je einmal beantwortet", hat(c, "kaufAktiv=true") && hat(d, "kaufAktiv=true") && hat(e, "4,99") && BillingClient.zahl("VERBINDE") == 2, c, d, e);
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("reisst")); c = s(); d = k(); e = w(); Handler.vor(600);
        z("K3 reißt immer ab: nach 0,5 s beendet, kein Pro", hat(c, "kaufAktiv=null") && hat(d, "ergebnis=fehler") && hat(e, "REJECT"), c, d, e);
        BillingClient.aufbau = new ArrayList<>(List.of("ok")); c = s(); d = k(); z("K3 ... danach Play Store wieder da: geht ohne Neustart", hat(c, "kaufAktiv=false") && d.antworten == 0 && BillingClient.zahl("KAUFFENSTER") == 1, c, d);
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("stumm")); c = s(); d = w(); Handler.vor(10400); boolean wartet = c.antworten == 0; Handler.vor(200);
        z("K3 Play Store antwortet nie: nach 10,5 s beendet", wartet && hat(c, "kaufAktiv=null") && hat(d, "REJECT"), c, d);
        BillingClient.aufbau = new ArrayList<>(List.of("ok")); c = s(); z("K3 ... danach geht es wieder", hat(c, "kaufAktiv=false"), c);
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("stumm", "ok")); c = s(); BillingClientStateListener alt = BillingClient.letzterAufbau; Handler.vor(6000); alt.onBillingSetupFinished(new BillingResult(0)); alt.onBillingServiceDisconnected();
        z("K3 erster Versuch stumm, zweiter ok, späte Antwort des ersten: eine Antwort", hat(c, "kaufAktiv=false"), c);
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("selbst")); c = s(); d = w(); Handler.vor(1400); wartet = c.antworten == 0; Handler.vor(200);
        z("K3 Googles Bibliothek verbindet selbst neu: darauf gewartet, eine Antwort", wartet && hat(c, "kaufAktiv=false") && hat(d, "kaufAktiv=false"), c, d);
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("doppelt", "ok")); c = s(); Handler.vor(20000); z("K3 doppelte Meldung der Verbindung: eine Antwort", c.antworten == 1, c);
        neu(); c = s(); BillingClient.aktuell.reisseAb(); d = s(); z("K3 Abriss nach dem Aufbau: nächster Aufruf verbindet neu", hat(c, "false") && hat(d, "kaufAktiv=false") && BillingClient.zahl("VERBINDE") == 2, c, d);
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("fehler", "ok")); c = s(); Handler.vor(600); z("K3 Dienst kurz nicht erreichbar: zweiter Versuch klappt", hat(c, "kaufAktiv=false"), c);
        neu(); BillingClient.abfrageStumm = true; c = s(); Handler.vor(13999); wartet = c.antworten == 0; Handler.vor(1); BillingClient.spaet.get(0).onQueryPurchasesResponse(new BillingResult(0), List.of(kauf(PURCHASED)));
        z("K3 Abfrage hängt: nach 14 s unbekannt, späterer Kauf als Ereignis", wartet && hat(c, "kaufAktiv=null") && p.ev.size() == 1, c);

        // ---- K4: Bestätigung ----
        neu(); BillingClient.ackCodes = new ArrayList<>(List.of(12, 0)); BillingClient.kaeufe.add(kauf(PURCHASED)); c = s(); boolean noch = !BillingClient.kaeufe.get(0).ack; Handler.vor(2000);
        z("K4 Bestätigung scheitert einmal: nach 2 s nachgeholt", hat(c, "kaufAktiv=true") && noch && BillingClient.kaeufe.get(0).ack && BillingClient.zahl("BESTAETIGE") == 2, c);
        neu(); BillingClient.ackCodes = new ArrayList<>(List.of(12)); BillingClient.kaeufe.add(kauf(PURCHASED)); s(); p.zurueck(); p.zurueck(); Handler.vor(3600000);
        z("K4 scheitert immer: 1 + 3 Versuche, dann Ruhe; Rückkehr verdoppelt laufende nicht", BillingClient.zahl("BESTAETIGE") == 4 && Handler.offen() == 0);
        BillingClient.ackCodes = new ArrayList<>(); p.zurueck(); z("K4 ... Rückkehr in die App holt es nach", BillingClient.kaeufe.get(0).ack);
        neu(); BillingClient.ackCodes = new ArrayList<>(List.of(12)); BillingClient.kaeufe.add(kauf(PURCHASED)); s(); Handler.vor(3600000); BillingClient.ackCodes = new ArrayList<>(); start(); s(); z("K4 Neustart holt es nach", BillingClient.kaeufe.get(0).ack);
        neu(); BillingClient.ackStumm = true; BillingClient.kaeufe.add(kauf(PURCHASED)); s(); Handler.vor(3600000); long n1 = BillingClient.zahl("BESTAETIGE"); BillingClient.ackStumm = false; p.zurueck(); z("K4 Google antwortet nie: begrenzt, Rückkehr holt es nach", n1 == 4 && BillingClient.kaeufe.get(0).ack);
        neu(); BillingClient.kaeufe.add(kauf(PENDING)); s(); p.zurueck(); z("K4 ausstehende Zahlung wird nie bestätigt", BillingClient.zahl("BESTAETIGE") == 0);
        neu(); BillingClient.ackCodes = new ArrayList<>(List.of(12)); BillingClient.kaeufe.add(kauf(PURCHASED)); s(); p.ende(); z("App beendet: keine offenen Aufgaben", Handler.offen() == 0);

        // ---- FIX3: Messpunkt für die Zählung fehlender Käufe, bei jeder Abfrage frisch ----
        android.os.SystemClock.laufzeit = 5000; neu(); c = s(); z("FIX3 status(): Laufzeit und Neustarts", hat(c, "laufzeit=5000") && c.r.contains("neustarts=7"), c);
        android.os.SystemClock.laufzeit = 90005000L; c = s(); z("FIX3 zweite Abfrage im selben Prozess: neue Laufzeit", hat(c, "laufzeit=90005000"), c);
        android.provider.Settings.Global.wirft = true; c = s(); z("FIX3 Neustarts nicht lesbar: -1, Antwort kommt trotzdem", hat(c, "neustarts=-1") && c.r.contains("kaufAktiv=false"), c); android.provider.Settings.Global.wirft = false;

        // ---- K5 und Fehler 3: der allererste Start wird festgehalten ----
        feld = KaufPlugin.class.getDeclaredField("ersterStart"); feld.setAccessible(true);
        merke = KaufPlugin.class.getDeclaredMethod("merkeErstenStart", Context.class); merke.setAccessible(true);
        Path ordner = Files.createTempDirectory("awp-kauf"); Context.datenOrdner = ordner.toString();
        Path web = ordner.resolve("app_webview"), notiz = ordner.resolve("no_backup").resolve("erster-start-221"), files = ordner.resolve("files"), abos = files.resolve("abos.json"), stand = files.resolve("pro-status.json");
        neu(); BillingClient.aufbau = new ArrayList<>(List.of("stumm")); prozess(1000, 2000); c = in();
        z("K5 installation(): sofort, ohne Play Store, beide Zeiten, keine Spur", hat(c, "ersteInstallation=1000") && c.r.contains("letzteAktualisierung=2000") && c.r.contains("vorherBenutzt=false") && c.r.contains("altdaten=false") && c.r.contains("festgehalten=true"), c);
        z("FIX2 keine Versionsnummer und kein Nebenprofil mehr in der Antwort", !c.r.contains("versionCode") && !c.r.contains("nebenprofil"), c);
        z("F3 Notiz liegt vor dem Start der WebView auf dem Gerät, außerhalb der Google-Sicherung", Files.readString(notiz).equals("2;nein;nein;1000;2000;ende\n") && !Files.exists(web));
        Files.createDirectory(web); Files.createDirectory(files); Files.createFile(abos); merke.invoke(null, new Context()); c = in(); z("K5 im selben Prozess nicht neu bewertet", hat(c, "vorherBenutzt=false") && c.r.contains("altdaten=false"), c);
        prozess(1000, 9000); c = in(); z("F3 Abbruch, Eintrag angelegt, dann nächstes Update: weiter der erste Start (keine Spur, Zeiten von damals)", hat(c, "vorherBenutzt=false") && c.r.contains("altdaten=false") && c.r.contains("letzteAktualisierung=2000") && c.r.contains("festgehalten=true"), c);
        Files.writeString(notiz, "2;ja;ja;1000;2000;ende\n"); prozess(5000, 9000); c = in(); z("F3 Notiz einer früheren Version wird nicht überschrieben", hat(c, "vorherBenutzt=true") && c.r.contains("altdaten=true") && c.r.contains("ersteInstallation=1000"), c);
        for (String kaputt : new String[] { "", "2;nein;nein;10", "Unsinn", "2;nein;nein;x;y;ende", "1;nein;1000;2000;12;ende" }) { Files.writeString(notiz, kaputt); prozess(3000, 4000); c = in(); z("F3 beschädigte Notiz (" + kaputt + "): neu festgehalten, kein Absturz", hat(c, "ersteInstallation=3000") && Files.readString(notiz).equals("2;ja;ja;3000;4000;ende\n"), c); }
        // Update von 2.0.x: Einträge da, kein Pro-Stand
        Files.delete(notiz); prozess(1000, 2000); c = in(); z("FIX2 Update von 2.0.x mit Einträgen: beide Spuren", hat(c, "altdaten=true") && c.r.contains("vorherBenutzt=true"), c);
        Files.delete(notiz); Files.delete(abos); Files.createFile(files.resolve("notizen.json")); prozess(1000, 2000); c = in(); z("FIX2 Update von 2.0.x ohne Einträge: nur „schon benutzt“", hat(c, "altdaten=false") && c.r.contains("vorherBenutzt=true"), c);
        // Google-Sicherung eines 2.0.x-Käufers: Einträge, aber keine WebView-Spur
        Files.delete(notiz); Files.delete(web); Files.createFile(files.resolve("abos-kopie.json")); prozess(1000, 1000); c = in(); z("FIX2 neues Handy mit Sicherung aus 2.0.x: Einträge erkannt", hat(c, "altdaten=true") && c.r.contains("vorherBenutzt=false"), c);
        // 2.1.0/2.2.0 haben einen Pro-Stand: der entscheidet, keine Spur
        Files.delete(notiz); Files.createDirectory(web); Files.createFile(stand); prozess(1000, 2000); c = in(); z("FIX2 Update von 2.1.0/2.2.0 (Pro-Stand da): keine Spur", hat(c, "altdaten=false") && c.r.contains("vorherBenutzt=false"), c);
        // App-Daten gelöscht: alles weg
        Files.delete(notiz); Files.delete(web); try (var liste = Files.list(files)) { for (Path x : liste.toList()) Files.delete(x); } prozess(1000, 2000); c = in(); z("F2 App-Daten gelöscht: neu bewertet, keine Spur", hat(c, "vorherBenutzt=false") && c.r.contains("altdaten=false") && Files.exists(notiz), c);
        Files.delete(notiz); prozess(0, 0); PackageInfo.erste = 7000; PackageInfo.letzte = 8000; c = in(); z("Zeiten beim ersten Start nicht lesbar: später nachgeholt", hat(c, "ersteInstallation=7000") && c.r.contains("letzteAktualisierung=8000"), c);
        Files.delete(notiz); Files.delete(ordner.resolve("no_backup")); Files.createFile(ordner.resolve("no_backup")); prozess(1000, 2000); c = in(); z("Notiz nicht schreibbar: festgehalten=false, kein Absturz", hat(c, "festgehalten=false") && c.r.contains("ersteInstallation=1000"), c);

        System.out.println(ok + " von " + (ok + nein) + " Prüfungen bestanden");
        System.exit(nein == 0 ? 0 : 1);
    }
}
