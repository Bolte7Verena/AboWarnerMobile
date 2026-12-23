import Foundation
import UIKit
import MessageUI
import Capacitor

/// "Per E-Mail sichern" (ab 2.2.0): öffnet das Mail-Fenster von Apple (MessageUI) mit der
/// Sicherungsdatei als Anhang, Betreff und Text vorausgefüllt. Die App verschickt nichts
/// selbst: Abschicken oder Verwerfen entscheidet der Nutzer im Mail-Fenster.
///
/// Ergebnis an JavaScript:
///   "gesendet"    – Mail an die Mail-App übergeben (liegt dort im Postausgang;
///                   ob sie wirklich verschickt wurde, meldet iOS nicht)
///   "entwurf"     – als Entwurf gespeichert
///   "abgebrochen" – verworfen
/// Fehler "KEIN_MAILPROGRAMM": In Apples Mail-App ist kein Konto eingerichtet
/// (dann bietet die App das Teilen-Menü an).
@objc(MailSicherungPlugin)
public class MailSicherungPlugin: CAPPlugin, CAPBridgedPlugin, MFMailComposeViewControllerDelegate {
    public let identifier = "MailSicherungPlugin"
    public let jsName = "MailSicherung"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "verfuegbar", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "sende", returnType: CAPPluginReturnPromise)
    ]

    private var offenerAufruf: CAPPluginCall?

    @objc func verfuegbar(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            call.resolve(["verfuegbar": MFMailComposeViewController.canSendMail()])
        }
    }

    @objc func sende(_ call: CAPPluginCall) {
        let dateiname = call.getString("dateiname") ?? ""
        let betreff = call.getString("betreff") ?? ""
        let text = call.getString("text") ?? ""
        // Nur eine Datei direkt im Cache-Ordner der App (Directory.Cache), nie ein anderer Pfad.
        guard !dateiname.isEmpty, !dateiname.contains("/"), !dateiname.hasPrefix("."),
              let ordner = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask).first,
              let daten = try? Data(contentsOf: ordner.appendingPathComponent(dateiname)) else {
            call.reject("Datei fehlt", "DATEI")
            return
        }
        DispatchQueue.main.async {
            guard MFMailComposeViewController.canSendMail() else {
                call.reject("Kein Mailprogramm", "KEIN_MAILPROGRAMM")
                return
            }
            guard self.offenerAufruf == nil else {
                call.reject("Läuft bereits", "LAEUFT")
                return
            }
            var oben = self.bridge?.viewController
            while let darueber = oben?.presentedViewController { oben = darueber }
            guard let anzeiger = oben else {
                call.reject("Kein Fenster", "FEHLER")
                return
            }
            let mail = MFMailComposeViewController()
            mail.mailComposeDelegate = self
            mail.setSubject(betreff)
            mail.setMessageBody(text, isHTML: false)
            mail.addAttachmentData(daten, mimeType: "application/json", fileName: dateiname)
            self.offenerAufruf = call
            anzeiger.present(mail, animated: true)
        }
    }

    public func mailComposeController(_ controller: MFMailComposeViewController, didFinishWith result: MFMailComposeResult, error: Error?) {
        controller.dismiss(animated: true)
        guard let call = offenerAufruf else { return }
        offenerAufruf = nil
        switch result {
        case .sent:
            call.resolve(["ergebnis": "gesendet"])
        case .saved:
            call.resolve(["ergebnis": "entwurf"])
        case .cancelled:
            call.resolve(["ergebnis": "abgebrochen"])
        case .failed:
            call.reject(error?.localizedDescription ?? "Mail fehlgeschlagen", "FEHLER")
        @unknown default:
            call.resolve(["ergebnis": "abgebrochen"])
        }
    }
}
