# Reel „Wie ein Loch entsteht“: Stimme aufnehmen (nur am PC)

Bild und Musik sind fertig. Es fehlt nur die Stimme (Qwen3) aus `L:\Claude\Code\video-werkstatt`.

- `bild.mp4`: 1080 × 1920, 30 Bilder/s, 28,0 s, ohne Ton. Der Text ist schon im Bild.
- `musik.wav`: 28 s, schon leise (etwa -26 LUFS) für unter die Stimme.
- `koerper-zahn.json`: Sprechertext mit Startzeiten.

## Schritte
1. In der Werkstatt `STAND.md` (falls da) und ein vorhandenes `sprechtext/*.json` ansehen. Weicht das Format ab, `koerper-zahn.json` daran anpassen. Dann nach `sprechtext/koerper-zahn.json` kopieren.
2. `npm run vertonen-qwen -- koerper-zahn` (etwa 9 min Laden, dann etwa 20 s je Satz, im Hintergrund). Referenzstimme nicht ändern, nichts anderes Grafiklastiges starten.
3. Dauer je Satz in `src/audio/koerper-zahn.json` prüfen. Die Sätze müssen in diese Fenster passen: 0–3,2 · 3,2–7,6 · 7,6–11,4 · 11,4–15,4 · 15,4–19,4 · 19,4–24 · 24–28 Sekunden. Passt einer nicht: Satz neu erzeugen oder das Bild an der Stelle verlängern, nicht die Stimme schneller machen.
4. Mit ffmpeg mischen: jeden Satz per `adelay` auf seine Startzeit, `musik.wav` darunter (`amix` mit `normalize=0`), Bild mit `-c:v copy`. Danach `loudnorm=I=-15:TP=-1.5:LRA=11`, `-ar 48000 -c:a aac -b:a 192k -movflags +faststart`.
5. Ergebnis: `out/Koerper_01_Zahn_Upload.mp4`, genau 28,0 s, etwa -15 LUFS. Tekin bitten, auf Versprecher zu achten.

`bild-bauen.js` und `musik-bauen.py` haben Bild und Musik erzeugt (brauchen Playwright, numpy und die App auf Port 8124).

## Instagram-Text
Warum bekommt ein Zahn ein Loch? 🦷

✅ Bakterien im Belag machen aus Zucker Säure
✅ Die Säure löst den Zahnschmelz auf
✅ Zweimal am Tag mit Fluorid putzen schützt

Folge Kompass Körper für mehr Videos über deinen Körper.
Nur zur Information. Ersetzt keinen Arztbesuch.

#zähne #karies #zahnpflege #zahnarzt #gesundheit #körper #einfacherklärt #wissen #lernen
