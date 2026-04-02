# Profidepot Configurator

Lokale Web-App auf Basis der bereitgestellten Excel-Datei `Profidepot_Configurator_v2_Design (2)-1.xlsx`.

## Enthaltene Funktionen

- Mandantendaten und Anlageparameter erfassen
- Bucket-Allokation fuer das Standard-Beratungsportfolio pflegen
- Automatische Positionsverteilung fuer B1, B2, B3 sowie B4 Core/Satellit
- Reines Investment Portfolio mit Liquiditaets-Mindestcheck und automatischer Core-Berechnung
- Depotzusammensetzung nach Assetklassen inklusive Diagramm
- Lokale Speicherung im Browser per `localStorage`

## Start

Die App ist statisch und benoetigt keinen Build-Schritt.

1. `index.html` im Browser oeffnen
2. Alternativ mit einem beliebigen kleinen lokalen Webserver ausliefern

## Dateien

- `index.html` - Struktur der App
- `styles.css` - Layout und Design
- `app.js` - Datenmodell und Berechnungslogik
