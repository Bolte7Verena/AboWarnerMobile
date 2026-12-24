# Abo-Warner Pro (Mobile)

## Feste Regel: Keine echten Marken
- In Musterdaten, Screenshots, Store-Texten, Videos, Werbung und Landingpages NIE echte Marken- oder Firmennamen verwenden (z. B. Netflix, Spotify, Disney+, Microsoft, Amazon, Apple-/Google-Dienste usw.).
- Stattdessen neutrale, erfundene Namen, die keiner echten Marke ähneln (z. B. "Streaming-Abo", "Musik-Abo", "Fitnessstudio").
- Vor dem Erstellen von Store-Material (Screenshots, Texte, Grafiken) immer die aktuellen Regeln von Google Play und Apple App Store prüfen und einhalten, inklusive der genauen Formate, die die Store-Konsole verlangt.
- Gilt für jede App, auch für künftige.

## Feste Regel: Prüfungen räumen hinter sich auf
- Jede Prüfung löscht am Ende selbst, was sie angelegt hat: Browser-Testprofile, Projektkopien, entpackte Pakete, Bilder und andere Zwischendateien. Das gilt auch nach einem Fehler oder Abbruch.
- Nur Eigenes löschen: jeden Pfad einzeln und vollständig angeben, nie mit Platzhaltern auf einem übergeordneten Ordner.
- Verknüpfungen (z. B. auf `node_modules`) zuerst entfernen, nur die Verknüpfung, nie das Ziel.
- Zwischendateien gehören in den Temp-Ordner, nie ins Projekt.
- Werkzeuge in `tools/`, die Chrome starten, rufen direkt danach `raeumeProfilAuf(prof, ch)` aus `tools/testprofil.mjs` auf.
- Was gebraucht wird (Bericht, Ergebnis), vorher ins Projekt übernehmen. Was liegen bleibt, im Bericht nennen.
