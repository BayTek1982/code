#!/bin/bash
# Baut die App und lädt sie ins Webseiten-Repo (geographie.kompassapps.de). Aufruf: bash deploy.sh "Nachricht"
set -e
D=$(cd "$(dirname "$0")" && pwd); W=/home/user/geographie-
python3 "$D/build.py"
cd "$W" && git pull -q --ff-only origin main
# Schutz: andere Sitzungen ändern die Webseite auch. Nur weitermachen, wenn der Stand bekannt ist.
if [ "$(git rev-parse HEAD)" != "$(cat "$D/.webseite-stand")" ]; then echo "STOPP: Webseite wurde woanders geändert – erst abgleichen, dann .webseite-stand anpassen"; exit 1; fi
cp -r "$D/index.html" "$D/kompass-farben.js" "$D/vorschau.jpg" "$D/manifest.json" "$D/fonts" "$W/"
v=$(grep -o "geo-v[0-9]*" sw.js | head -1 | grep -o "[0-9]*"); sed "s/VERSION='[^']*'/VERSION='geo-v$((v+1))'/" "$D/sw.js" > sw.js
cp sw.js "$D/sw.js"
git add -A && git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017snxwacjhDWKiZVuYUooqz" && git push -q origin main && git rev-parse HEAD > "$D/.webseite-stand" && echo "Webseite aktualisiert (sw $((v+1)))"
