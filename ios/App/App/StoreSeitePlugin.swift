import Foundation
import UIKit
import Capacitor

/// "App bewerten" (ab 2.2.0): öffnet nur die Seite der App im App Store, direkt beim
/// Schreiben einer Bewertung. Keine Bibliothek, keine Berechtigung, nichts wird übertragen;
/// die App erfährt nicht, ob bewertet wird. Die Adresse steht fest hier.
/// Ergebnis: { geoeffnet: true|false }; bei false zeigt die App eine kurze Meldung.
/// Das automatische Bewertungsfenster von Apple (BewertungPlugin.swift) ist davon getrennt.
@objc(StoreSeitePlugin)
public class StoreSeitePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "StoreSeitePlugin"
    public let jsName = "StoreSeite"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "oeffnen", returnType: CAPPluginReturnPromise)
    ]

    static let adresse = "https://apps.apple.com/app/id6824655836?action=write-review"

    @objc func oeffnen(_ call: CAPPluginCall) {
        guard let url = URL(string: StoreSeitePlugin.adresse) else {
            call.resolve(["geoeffnet": false])
            return
        }
        DispatchQueue.main.async {
            UIApplication.shared.open(url, options: [:], completionHandler: { erfolg in
                call.resolve(["geoeffnet": erfolg])
            })
        }
    }
}
