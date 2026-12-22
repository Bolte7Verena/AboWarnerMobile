# Prüfnotiz für Apple, Version 2.1.0 (Entwurf)

Stand: 22.12.2026 · Lilly · Entwurf, von Jens freizugeben.
Feld in App Store Connect: Version 2.1.0 → „App-Prüfungsinformationen“ → „Notizen“ (höchstens 4000 Zeichen). Der englische Text unten hat etwa 1930 Zeichen.
Ersetzt den alten Hinweis „in der App wird nichts verkauft“. Der gilt ab 2.1.0 nicht mehr.

Die Knopftexte sind aus `src/i18n/en.js` übernommen, genau so, wie sie in der App stehen.

---

## Englisch (zum Einfügen)

```
Thank you for reviewing Abo-Warner Pro 2.1.0.

WHAT IS NEW
Version 2.1.0 adds a free version and one In-App Purchase:
- Product ID: pro_unbegrenzt
- Type: Non-Consumable (one-time purchase, not a subscription)
- The free version allows up to 3 entries (subscriptions or contracts) with all features. Pro unlocks unlimited entries.
- The price is loaded from the App Store (StoreKit 2). No account, no login, no server.

HOW TO REACH THE PURCHASE
Please start with a fresh install (no data from an older version on the device) and be signed in with your Sandbox Apple Account.

Option A (via the limit):
1. Tap "New subscription".
2. Fill in "Subscription name", "Cost", "Category", "Next payment" and "Notice period" (any number, or choose "Cancel anytime"), then tap "Save subscription".
3. Repeat until 3 entries exist.
4. Tap "New subscription" again. Instead of the form, the purchase screen "Unlimited subscriptions with Pro" opens, with the button "Unlock unlimited – [price]", plus "Restore purchases" and "Not now".

Option B (directly):
Scroll to the bottom of the main screen, to the section "Back up your data". It shows "Free version: X of 3 entries used (subscriptions and contracts)." with the buttons "Unlock unlimited" and "Restore purchases".

RESTORE PURCHASES
"Restore purchases" is always available in the purchase screen and in the "Back up your data" section, as long as Pro is not active.

EXISTING CUSTOMERS
Until now the app was a paid app. Customers who bought it before the change get Pro automatically (based on the App Store app transaction or on data from an older version on the device). In that case the purchase buttons are hidden and the app shows "Pro unlocked". This is why a fresh install is needed to see the purchase.

PRIVACY
All data stays on the device. The app sends no data to us or to third parties. The purchase is handled entirely by Apple.

Contact: kontakt@appvektor.com
```

---

## Deutsche Übersetzung (nur zum Lesen, nicht einfügen)

Danke, dass Sie Abo-Warner Pro 2.1.0 prüfen.

**Was ist neu**
Version 2.1.0 bringt eine kostenlose Version und einen In-App-Kauf:
- Produkt-ID: pro_unbegrenzt
- Typ: Nicht verbrauchbar (einmaliger Kauf, kein Abo)
- Die kostenlose Version erlaubt bis zu 3 Einträge (Abos oder Verträge), mit allen Funktionen. Pro schaltet unbegrenzt viele Einträge frei.
- Den Preis lädt die App aus dem App Store (StoreKit 2). Kein Konto, keine Anmeldung, kein Server.

**So kommen Sie zum Kauf**
Bitte frisch installieren (keine Daten einer älteren Version auf dem Gerät) und mit Ihrem Sandbox-Apple-Account angemeldet sein.

Weg A (über die Grenze):
1. „Neues Abo“ antippen.
2. „Abo-Name“, „Kosten“, „Kategorie“, „Nächste Zahlung“ und „Kündigungsfrist“ ausfüllen (beliebige Zahl oder „Jederzeit kündbar“), dann „Abo speichern“ antippen.
3. Wiederholen, bis 3 Einträge da sind.
4. Noch einmal „Neues Abo“ antippen. Statt des Formulars öffnet sich das Kauf-Fenster „Unbegrenzt viele Abos mit Pro“ mit dem Knopf „Unbegrenzt freischalten – [Preis]“, dazu „Käufe wiederherstellen“ und „Nicht jetzt“.

Weg B (direkt):
Auf der Hauptseite ganz nach unten scrollen, zum Bereich „Daten sichern“. Dort steht „Kostenlose Version: X von 3 Einträgen genutzt (Abos und Verträge).“ mit den Knöpfen „Unbegrenzt freischalten“ und „Käufe wiederherstellen“.

**Käufe wiederherstellen**
„Käufe wiederherstellen“ ist immer im Kauf-Fenster und im Bereich „Daten sichern“ zu finden, solange Pro nicht aktiv ist.

**Bestandskunden**
Bisher war die App kostenpflichtig. Wer sie vor der Umstellung gekauft hat, bekommt Pro automatisch (über Apples Kaufbeleg der App oder über Daten einer älteren Version auf dem Gerät). Dann sind die Kauf-Knöpfe ausgeblendet, und die App zeigt „Pro freigeschaltet“. Deshalb ist eine frische Installation nötig, um den Kauf zu sehen.

**Datenschutz**
Alle Daten bleiben auf dem Gerät. Die App sendet keine Daten an uns oder an Dritte. Den Kauf wickelt vollständig Apple ab.

Kontakt: kontakt@appvektor.com

---

## Hinweise für Jens

- Weg B klappt nur, wenn die App Apples Antwort schon hat. Ist der Stand „unklar“ (keine Antwort von Apple), sind die Knöpfe versteckt (siehe BERICHT-IOS-KAUF.md). Deshalb steht in der Notiz „signed in with your Sandbox Apple Account“.
- Die Notiz nennt keinen festen Preis. Apple zeigt dem Prüfer den Preis seines Landes.
- Kontaktadresse wie im Impressum der App. Bitte prüfen, ob in App Store Connect unter „Kontaktinformationen“ dieselbe steht.
