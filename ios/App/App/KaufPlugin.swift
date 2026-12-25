import Foundation
import StoreKit
import UIKit
import Capacitor

/// Kostenlos + Pro (ab 2.1.0): In-App-Kauf "pro_unbegrenzt" direkt über Apples
/// StoreKit 2. Kein fremder Dienst, kein eigener Server. Die App fragt nur den
/// App Store auf dem Gerät; Apple signiert die Antworten, StoreKit prüft sie.
///
/// Methoden (Rückgaben siehe src/pro.js):
///   status()           Kauf aktiv/widerrufen, Umgebung des Kaufs, TestFlight ja/nein.
///                      Ohne Kaufbeleg: Hängt der, soll der Kaufstand trotzdem ankommen.
///   beleg()            Kaufbeleg der App (AppTransaction, ab iOS 16). Fragt still; nur mit
///                      { nachfragen: true } darf Apple ein Anmeldefenster zeigen.
///   produkt()          Preis aus dem App Store (displayPrice)
///   kaufe()            Kauf starten
///   wiederherstellen() AppStore.sync(), danach Kaufstatus ({ abgebrochen: true }, wenn
///                      die Anmeldung beim App Store abgebrochen wurde)
/// Laut Apple zeigen nur AppStore.sync() und AppTransaction.refresh() ein Anmeldefenster. Beide
/// laufen deshalb nur, wenn der Nutzer selbst auf "Käufe wiederherstellen" tippt.
/// Zeitlimits stehen in src/pro.js; eine Antwort, die später kommt, wird dort noch übernommen.
/// Ereignis "kaufGeaendert": Kauf kam außerhalb des Kauf-Dialogs an (z.B. Kaufanfrage
/// der Familie freigegeben) oder wurde von Apple widerrufen (Erstattung).
@objc(KaufPlugin)
public class KaufPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "KaufPlugin"
    public let jsName = "Kauf"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "beleg", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "produkt", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "kaufe", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "wiederherstellen", returnType: CAPPluginReturnPromise)
    ]

    static let produktID = "pro_unbegrenzt"
    private var aktualisierungen: Task<Void, Never>?

    public override func load() {
        // Apple verlangt, Transaktionen auch außerhalb des Kaufs abzuholen und abzuschließen.
        aktualisierungen = Task.detached { [weak self] in
            for await ergebnis in Transaction.updates {
                guard case .verified(let transaktion) = ergebnis,
                      transaktion.productID == KaufPlugin.produktID else { continue }
                await transaktion.finish()
                let widerrufen = transaktion.revocationDate != nil
                var daten: [String: Any] = ["kaufAktiv": !widerrufen, "widerrufen": widerrufen]
                KaufPlugin.ergaenzeUmgebung(&daten, transaktion)
                self?.meldeKaufGeaendert(daten)
            }
        }
    }

    /// Ereignis "kaufGeaendert" an die App-Seite.
    /// retainUntilConsumed: Hört die App-Seite noch nicht zu (gleich nach dem Start,
    /// vor pro.starte()), hält Capacitor die Meldung fest und stellt sie beim ersten
    /// addListener("kaufGeaendert") zu (CAPPlugin.m, sendRetainedArgumentsForEvent).
    /// Gesendet wird auf Capacitors Warteschlange "bridge" (CapacitorBridge.swift,
    /// dispatchQueue), auf der auch addListener läuft: So greifen Meldung und Anmelden
    /// nie gleichzeitig auf Capacitors Listen zu (Prüfung Runde 4, K-R4-1).
    /// Ist die Bridge keine CapacitorBridge, wird wie bisher direkt gesendet, damit
    /// keine Meldung verloren geht.
    private func meldeKaufGeaendert(_ daten: [String: Any]) {
        if let warteschlange = (self.bridge as? CapacitorBridge)?.dispatchQueue {
            warteschlange.async { [weak self] in
                self?.notifyListeners("kaufGeaendert", data: daten, retainUntilConsumed: true)
            }
        } else {
            notifyListeners("kaufGeaendert", data: daten, retainUntilConsumed: true)
        }
    }

    deinit {
        aktualisierungen?.cancel()
    }

    /// Kaufstand aus den lokal vorliegenden, von Apple signierten Transaktionen (ohne Anmeldefenster).
    static func kaufZustand() async -> [String: Any] {
        var antwort: [String: Any] = [
            "kaufAktiv": false,
            "widerrufen": false,
            "testInstallation": istTestInstallation()
        ]
        for await ergebnis in Transaction.currentEntitlements {
            if case .verified(let transaktion) = ergebnis,
               transaktion.productID == produktID,
               transaktion.revocationDate == nil {
                antwort["kaufAktiv"] = true
                ergaenzeUmgebung(&antwort, transaktion)
                return antwort
            }
        }
        if let letzte = await Transaction.latest(for: produktID),
           case .verified(let transaktion) = letzte,
           transaktion.revocationDate != nil {
            antwort["widerrufen"] = true
        }
        return antwort
    }

    /// Stammt der Kauf aus dem echten App Store oder aus Apples Testumgebung? (ab iOS 16)
    static func ergaenzeUmgebung(_ daten: inout [String: Any], _ transaktion: Transaction) {
        daten["testInstallation"] = istTestInstallation()
        if #available(iOS 16.0, *) {
            daten["kaufUmgebung"] = umgebungsText(transaktion.environment)
        }
    }

    /// Fester Text für die echte Umgebung, damit src/pro.js nicht von Apples Schreibweise abhängt.
    @available(iOS 16.0, *)
    static func umgebungsText(_ umgebung: AppStore.Environment) -> String {
        return umgebung == .production ? "Production" : umgebung.rawValue
    }

    /// true = sicher TestFlight (der Beleg heißt dort "sandboxReceipt"). false heißt nur: nicht
    /// erkannt. Reiner Dateiname, also sofort da und auch ohne Internet.
    static func istTestInstallation() -> Bool {
        return Bundle.main.appStoreReceiptURL?.lastPathComponent == "sandboxReceipt"
    }

    @objc func status(_ call: CAPPluginCall) {
        Task {
            call.resolve(await KaufPlugin.kaufZustand())
        }
    }

    @objc func beleg(_ call: CAPPluginCall) {
        let nachfragen = call.getBool("nachfragen") ?? false
        Task {
            guard #available(iOS 16.0, *) else {
                // iOS 15: kein Kaufbeleg über StoreKit 2 (Regel dafür in src/pro.js).
                call.resolve(["belegStatus": "nichtVerfuegbar"])
                return
            }
            var antwort = KaufPlugin.deuteBeleg(try? await AppTransaction.shared)
            if nachfragen, antwort["belegStatus"] as? String != "ok" {
                antwort = KaufPlugin.deuteBeleg(try? await AppTransaction.refresh())
            }
            call.resolve(antwort)
        }
    }

    /// nil = Apple hat keinen Beleg geliefert (z.B. offline oder nicht angemeldet).
    @available(iOS 16.0, *)
    static func deuteBeleg(_ ergebnis: VerificationResult<AppTransaction>?) -> [String: Any] {
        guard let ergebnis = ergebnis else { return ["belegStatus": "fehler"] }
        guard case .verified(let beleg) = ergebnis else { return ["belegStatus": "ungeprueft"] }
        let angaben: [String: Any] = [
            "umgebung": umgebungsText(beleg.environment),
            "urspruenglicheVersion": beleg.originalAppVersion,
            "urspruenglichesKaufdatum": beleg.originalPurchaseDate.timeIntervalSince1970 * 1000
        ]
        return ["belegStatus": "ok", "beleg": angaben]
    }

    @objc func produkt(_ call: CAPPluginCall) {
        Task {
            do {
                guard let produkt = try await Product.products(for: [KaufPlugin.produktID]).first else {
                    call.reject("Produkt nicht gefunden", "NICHT_GEFUNDEN")
                    return
                }
                call.resolve(["preis": produkt.displayPrice])
            } catch {
                call.reject("Preis nicht ladbar", "NICHT_ERREICHBAR", error)
            }
        }
    }

    /// Aktuelles Fenster der App (für Apples Kauf-Bestätigung), sonst nil.
    @MainActor
    private func aktuelleSzene() -> UIWindowScene? {
        if let szene = bridge?.viewController?.view.window?.windowScene {
            return szene
        }
        return UIApplication.shared.connectedScenes
            .compactMap { $0 as? UIWindowScene }
            .first { $0.activationState == .foregroundActive }
    }

    @objc func kaufe(_ call: CAPPluginCall) {
        // Auf dem Hauptthread: Das Fenster darf nur dort abgefragt werden, und
        // purchase(confirmIn:) ist @MainActor. Die Store-Abfragen warten nur, blockieren nicht.
        Task { @MainActor in
            do {
                guard let produkt = try await Product.products(for: [KaufPlugin.produktID]).first else {
                    call.resolve(["ergebnis": "fehler"])
                    return
                }
                // Ab iOS 17: Kauf-Bestätigung im aktuellen Fenster (Apple: purchase(confirmIn:options:)
                // mit UIScene). Älteres iOS oder kein Fenster: wie bisher purchase().
                let ergebnis: Product.PurchaseResult
                if #available(iOS 17.0, *), let szene = aktuelleSzene() {
                    ergebnis = try await produkt.purchase(confirmIn: szene)
                } else {
                    ergebnis = try await produkt.purchase()
                }
                switch ergebnis {
                case .success(let pruefung):
                    guard case .verified(let transaktion) = pruefung else {
                        call.resolve(["ergebnis": "fehler"])
                        return
                    }
                    await transaktion.finish()
                    var antwort: [String: Any] = ["ergebnis": "gekauft"]
                    KaufPlugin.ergaenzeUmgebung(&antwort, transaktion)
                    call.resolve(antwort)
                case .userCancelled:
                    call.resolve(["ergebnis": "abgebrochen"])
                case .pending:
                    call.resolve(["ergebnis": "ausstehend"])
                @unknown default:
                    call.resolve(["ergebnis": "fehler"])
                }
            } catch {
                call.resolve(["ergebnis": "fehler"])
            }
        }
    }

    @objc func wiederherstellen(_ call: CAPPluginCall) {
        Task {
            do {
                try await AppStore.sync()
            } catch {
                // Anmeldung beim App Store abgebrochen: kein Verbindungsfehler, die App
                // zeigt dann keine Meldung (src/pro.js, src/pro-dialog.js).
                if let storeFehler = error as? StoreKitError, case .userCancelled = storeFehler {
                    call.resolve(["abgebrochen": true])
                    return
                }
                call.reject("App Store nicht erreichbar", "NICHT_ERREICHBAR", error)
                return
            }
            call.resolve(await KaufPlugin.kaufZustand())
        }
    }
}
