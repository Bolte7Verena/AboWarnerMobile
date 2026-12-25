# Prüfnotiz für Apple, iPhone-Version 2.2.1 (Build 8)

Stand: 25.12.2026 · Lilly · Entwurf, von Jens freizugeben. Nirgends eingetragen.
Feld in App Store Connect: Version 2.2.1 → „App-Prüfungsinformationen“ → „Notizen“ (höchstens 4000 Byte, hier 2390). Die Knopftexte sind mit `src/i18n/en.js` abgeglichen.

## Englisch (zum Einfügen)

```text
Thank you for reviewing Abo-Warner Pro 2.2.1.

WHAT IS NEW
The app is now usable without a purchase for up to 3 entries, and has one In-App Purchase:
- Product ID: pro_unbegrenzt
- Type: Non-Consumable (one-time purchase, not a subscription)
- Up to 3 entries (subscriptions or contracts) with all features. Pro unlocks unlimited entries.
- The price is loaded from the App Store (StoreKit 2). No account, no login, no server.

HOW TO REACH THE PURCHASE SCREEN
No demo account is needed. In Apple's test environment (Sandbox, TestFlight) nobody counts as an existing customer, so the purchase is always offered until it has been bought.

Option A (directly):
Open the app and scroll to the bottom of the main screen, to the section "Back up your data". Tap "Unlock unlimited". If the App Store has not answered yet, this button can take up to 15 seconds to appear after the first launch.

Option B (via the limit):
1. Tap "New subscription".
2. Fill in "Subscription name", "Cost", "Category", "Next payment" and "Notice period" (any number, or choose "Cancel anytime"), then tap "Save subscription".
3. Repeat until 3 entries exist.
4. Tap "New subscription" again. After up to 3 seconds the purchase screen "Unlimited subscriptions with Pro" opens instead of the form, with the button "Unlock unlimited – [price]", plus "Restore purchases" and "Not now".

After the purchase the screen closes, a confirmation appears and any number of entries can be added.

RESTORE PURCHASES
"Restore purchases" is in the purchase screen and in the section "Back up your data", as long as Pro is not active. Apart from the purchase itself, only this button may show the App Store sign-in; the app never triggers it by itself.

BACKUPS
Restoring a backup with more than 3 entries also needs Pro and opens the same purchase screen. Existing entries are never deleted, hidden or locked. Without Pro, only adding more than 3 entries is limited.

EXISTING CUSTOMERS
Until now the app was a paid app. Customers who paid for it keep all features: the app reads the original app version from the App Store app transaction (builds 1 to 7 were paid) or finds data from an older version on the device. They see "Pro unlocked" and no purchase buttons.

PRIVACY
All data stays on the device. The app sends no data to us or to third parties. The purchase is handled entirely by Apple.

Contact: kontakt@appvektor.com
```

## Deutsche Übersetzung (nur zum Lesen)

Danke, dass Sie Abo-Warner Pro 2.2.1 prüfen.

**Was ist neu**
Die App lässt sich jetzt ohne Kauf mit bis zu 3 Einträgen nutzen und hat einen In-App-Kauf:
- Produkt-ID: pro_unbegrenzt
- Art: nicht verbrauchbar (einmaliger Kauf, kein Abo)
- Bis zu 3 Einträge (Abos oder Verträge) mit allen Funktionen. Pro schaltet unbegrenzt viele frei.
- Den Preis lädt die App aus dem App Store (StoreKit 2). Kein Konto, keine Anmeldung, kein Server.

**So kommen Sie zum Kauf-Fenster**
Ein Testkonto ist nicht nötig. In Apples Testumgebung (Sandbox, TestFlight) gilt niemand als Bestandskunde. Der Kauf wird dort also immer angeboten, bis er gekauft ist.

Weg A (direkt): App öffnen, auf der Hauptseite ganz nach unten zum Bereich „Daten sichern“ scrollen und „Unbegrenzt freischalten“ antippen. Hat der App Store noch nicht geantwortet, kann es nach dem ersten Start bis zu 15 Sekunden dauern, bis der Knopf erscheint.

Weg B (über die Grenze):
1. „Neues Abo“ antippen.
2. „Abo-Name“, „Kosten“, „Kategorie“, „Nächste Zahlung“ und „Kündigungsfrist“ ausfüllen (beliebige Zahl oder „Jederzeit kündbar“), dann „Abo speichern“ antippen.
3. Wiederholen, bis 3 Einträge da sind.
4. Noch einmal „Neues Abo“ antippen. Nach höchstens 3 Sekunden öffnet sich statt des Formulars das Kauf-Fenster „Unbegrenzt viele Abos mit Pro“ mit „Unbegrenzt freischalten – [Preis]“, „Käufe wiederherstellen“ und „Nicht jetzt“.

Nach dem Kauf schließt sich das Fenster, eine Bestätigung erscheint, und es lassen sich beliebig viele Einträge anlegen.

**Käufe wiederherstellen**
„Käufe wiederherstellen“ steht im Kauf-Fenster und im Bereich „Daten sichern“, solange Pro nicht aktiv ist. Außer beim Kauf selbst kann nur dieser Knopf die Anmeldung beim App Store zeigen. Die App löst sie nie von selbst aus.

**Sicherungen**
Auch eine Sicherung mit mehr als 3 Einträgen braucht Pro und öffnet dasselbe Kauf-Fenster. Vorhandene Einträge werden nie gelöscht, versteckt oder gesperrt. Ohne Pro ist nur das Anlegen von mehr als 3 Einträgen begrenzt.

**Bestandskunden**
Bisher war die App kostenpflichtig. Wer sie bezahlt hat, behält alle Funktionen: Die App liest die ursprüngliche Version aus Apples Kaufbeleg (Build 1 bis 7 waren bezahlt) oder findet Daten einer älteren Version auf dem Gerät. Diese Kunden sehen „Pro freigeschaltet“ und keine Kauf-Knöpfe.

**Datenschutz**
Alle Daten bleiben auf dem Gerät. Die App sendet keine Daten an uns oder an Dritte. Den Kauf wickelt vollständig Apple ab.

Kontakt: kontakt@appvektor.com

## Hinweise für Jens

- Den In-App-Kauf `pro_unbegrenzt` zusammen mit der Version einreichen. Er stand am 25.12.2026 auf „Bereit zum Einreichen“.
- Bitte prüfen, ob unter „Kontaktinformationen“ dieselbe Adresse steht.
- Das Prüfbild `store-assets/apple-review/pro-fenster-en.png` zeigt das Kauf-Fenster ohne den neuen Hinweis für frühere Käufer. Zum Prüfen reicht es, genauer wäre ein neues Bild (`tools/apple-pruefbild.mjs`).
