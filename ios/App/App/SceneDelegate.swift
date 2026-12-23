import UIKit
import Capacitor
import WebKit

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }

        let bridgeViewController = AppBridgeViewController()

        // Nur für automatisierte Store-Screenshots (Fastlane Snapshot/XCUITest,
        // siehe AboWarnerProUITests): setzt ein Flag im WebView-Kontext, BEVOR
        // die App-eigenen Skripte laufen, damit src/demo-seed.js feste
        // Demo-Abos anzeigen kann. Ohne dieses Startargument bleibt die App
        // für echte Nutzer unverändert — kein Einfluss auf das normale
        // Laufzeitverhalten.
        if ProcessInfo.processInfo.arguments.contains("UITEST_SEED_DEMO_DATA") {
            _ = bridgeViewController.view // erzwingt viewDidLoad, damit bridge/webView existieren
            let script = WKUserScript(
                source: "window.__UITEST_SEED_DEMO_DATA__ = true;",
                injectionTime: .atDocumentStart,
                forMainFrameOnly: true
            )
            bridgeViewController.bridge?.webView?.configuration.userContentController.addUserScript(script)
        }

        window = UIWindow(windowScene: windowScene)
        window?.rootViewController = bridgeViewController
        window?.makeKeyAndVisible()

        SceneDelegateProxy.shared.scene(scene, willConnectTo: session, options: connectionOptions)
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        SceneDelegateProxy.shared.scene(scene, openURLContexts: URLContexts)
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        SceneDelegateProxy.shared.scene(scene, continue: userActivity)
    }
}

/// Bridge-Controller der App: registriert die eigenen Plugins
/// (Texterkennung auf dem Gerät, siehe TextErkennungPlugin.swift;
/// In-App-Kauf über StoreKit 2, siehe KaufPlugin.swift;
/// "Per E-Mail sichern", siehe MailSicherungPlugin.swift;
/// Apples Bewertungsfenster, siehe BewertungPlugin.swift;
/// "App bewerten" öffnet die Seite im App Store, siehe StoreSeitePlugin.swift).
class AppBridgeViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(TextErkennungPlugin())
        bridge?.registerPluginInstance(KaufPlugin())
        bridge?.registerPluginInstance(MailSicherungPlugin())
        bridge?.registerPluginInstance(BewertungPlugin())
        bridge?.registerPluginInstance(StoreSeitePlugin())
    }
}
