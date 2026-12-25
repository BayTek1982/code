# Regeln für die Wissensdatenbank „Kompass Körper“

Zielgruppe: Laien. Sprache: einfaches, korrektes Deutsch (ä ö ü ß). Lern-App, keine Diagnose.

## Beschwerden: `daten/beschwerden-<teil>.json` = JSON-Liste, je Eintrag
- `id`: kurz, klein, ascii, mit Bindestrich, eindeutig
- `name`: deutscher Name; `fachname`: medizinischer Name
- `region`: z. B. "Knie"; `ort`: genaue Stelle ("Innenseite", "Ferse hinten" …)
- `art`: Gelenk | Sehne | Muskel | Knochen | Nerv | Gefäß | Organ | Haut | Entzündung | Verletzung | Sonstiges
- `haeufigkeit`: häufig | gelegentlich | selten
- `gefuehl`: wie es sich anfühlt, 1–2 Sätze
- `was_passiert`: was im Körper geschieht, 2–3 Sätze
- `ursachen`: Liste {"text", "sicherheit": "gesichert" | "vermutet"}
- `selbst_tun`: Liste (Bewegung, Alltag; Ernährung NUR wenn belegt)
- `mythos`: verbreiteter Irrtum mit Richtigstellung oder null
- `behandlung`: was Ärzte typischerweise tun, 1–2 Sätze, keine Dosierungen
- `arzt`: Liste Warnzeichen, wann zum Arzt
- `notfall`: true, wenn die Beschwerde selbst ein Notfall (112) ist, sonst false
- `quellen`: Liste {"titel","url"}, mindestens 1, nur wirklich gefundene Seiten

## Pflicht
- Nur Quellen eintragen, die in der Recherche tatsächlich gefunden wurden. Keine URL erfinden.
- Gute Quellen: gesundheitsinformation.de (IQWiG), AWMF-Leitlinien, gesund.bund.de, RKI, MSD Manual, NHS, AAOS/OrthoInfo, PubMed/PMC, Fachgesellschaften. Keine Shops oder Werbung.
- Eigene Worte, nichts abschreiben.
- Widersprechen sich Quellen oder fehlt ein Beleg: als "vermutet" kennzeichnen oder weglassen.
- Keine Heilversprechen.

## Zusatz (Wunsch des Auftraggebers)
- Neues Pflichtfeld in jedem Beschwerden-Eintrag: `vorbeugen`: Liste, wie man der Beschwerde vorbeugen kann (nur Belegtes). Ist nichts belegt, ein ehrlicher Satz dazu.
