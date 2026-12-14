# Echt-Check

Prüft Bilder, Screenshots und Videos: echt oder KI?

- `index.html` – die ganze App (eine Datei)
- `manifest.webmanifest`, `sw.js`, `icons/` – installierbar am Handy; unter Android erscheint Echt-Check im Teilen-Menü
- Läuft auch als Claude-Artefakt: dort gibt es zusätzlich den „KI-Blick“ (Claude schaut sich das Bild an)

## Was geprüft wird (alles im Browser, ohne Server)

- Content Credentials (C2PA) und XMP-Quellentyp „trainedAlgorithmicMedia“
- Namen von KI-Generatoren in den Metadaten (OpenAI, Midjourney, Google, Firefly, Stable Diffusion, ComfyUI, Runway, Kling …)
- Prompts in PNG-Dateien (Stable Diffusion, ComfyUI, NovelAI)
- Kameradaten (EXIF), Screenshot-Erkennung, typische KI-Bildgrößen, Videolänge
- Fehlerebenen-Analyse (ELA) als Bild

## Grenzen

- Screenshots und Social-Media-Downloads haben keine Metadaten, dann zählt nur der Blick aufs Bild
- Links aus Instagram, TikTok und YouTube lassen sich nicht laden (die Plattformen sperren das)
- SynthID (Google) kann nur Google selbst auslesen, z. B. in der Gemini-App
