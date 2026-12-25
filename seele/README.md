# Kompass Seele

Geführtes Erstgespräch zur seelischen Gesundheit: Fragebögen (PHQ-9, GAD-7, AUDIT-C), eigene Orientierungsfragen,
über 100 Fragen in der ausführlichen Fassung (Belastungen und seelische Grundbedürfnisse, nicht validiert), freies Gespräch mit Claude und Vorab-Einschätzung. **Keine Diagnose, keine Therapie.**

- Eine Datei: `index.html`, ohne Build.
- Das Gespräch mit Claude läuft nur als Claude-Artefakt (Fähigkeit `sample`). Woanders stellt die App sieben feste Fragen.
- Die Einschätzung (Punkte, Dringlichkeit, Notfallnummern) kommt aus festen Regeln (`werte()`), nicht von der KI.
- Antworten liegen in `sessionStorage`. Punktzahlen kommen nur auf Wunsch in `localStorage`.
- Vor einer öffentlichen Nutzung klären: fachliche Prüfung, Datenschutz (Gesundheitsdaten), Medizinprodukterecht,
  Nutzungsrechte der deutschen Fragebogen-Fassungen.

## Webseite

Der ganze Ordner ist fertig für GitHub Pages (seele.kompassapps.de). Dort läuft die App ohne Claude, mit festen Fragen und fester Auswertung.
Titelbild: mit Canva erzeugt. Schrift: Inter, liegt lokal (keine Google-Anfrage).
