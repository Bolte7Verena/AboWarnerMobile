import Foundation
import UIKit
import StoreKit
import Capacitor

/// "Bitte um Bewertung" (ab 2.2.0): ruft nur das offizielle Bewertungsfenster von Apple auf.
/// Kein eigener Text davor, kein Knopf. Ob das Fenster wirklich erscheint, entscheidet Apple
/// (höchstens 3-mal in 365 Tagen; in TestFlight nie). Wann angefragt wird, regelt
/// src/bewertung.js (mind. 3 Einträge, 21 Tage nach dem ersten, alle 120 Tage höchstens einmal,
/// nur direkt nach dem Speichern eines neuen Eintrags).
///
/// iOS 16 und neuer: AppStore.requestReview(in:) (Apples Empfehlung seit iOS 18, wo
/// SKStoreReviewController.requestReview(in:) als veraltet gilt). iOS 15:
/// SKStoreReviewController.requestReview(in:). Es wird nichts übertragen; die App erfährt
/// nicht, ob bewertet wurde.
@objc(BewertungPlugin)
public class BewertungPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "BewertungPlugin"
    public let jsName = "Bewertung"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "anfragen", returnType: CAPPluginReturnPromise)
    ]

    @objc func anfragen(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            // Nur in einer aktiven Szene im Vordergrund (sonst zeigt Apple ohnehin nichts).
            guard let szene = self.bridge?.viewController?.view.window?.windowScene
                    ?? UIApplication.shared.connectedScenes
                        .compactMap({ $0 as? UIWindowScene })
                        .first(where: { $0.activationState == .foregroundActive }),
                  szene.activationState == .foregroundActive else {
                call.resolve(["angefragt": false])
                return
            }
            if #available(iOS 16.0, *) {
                Task { @MainActor in
                    AppStore.requestReview(in: szene)
                }
            } else {
                SKStoreReviewController.requestReview(in: szene)
            }
            call.resolve(["angefragt": true])
        }
    }
}
