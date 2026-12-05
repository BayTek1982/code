#!/bin/bash
# Baut die App und lädt sie ins Webseiten-Repo (geographie.kompassapps.de). Aufruf: bash deploy.sh "Nachricht"
set -e
D=$(cd "$(dirname "$0")" && pwd); W=/home/user/geographie-
python3 "$D/build.py"
cd "$W" && git pull -q --ff-only origin main
cp "$D/index.html" "$D/kompass-farben.js" "$W/"
v=$(grep -o "geo-v[0-9]*" sw.js | grep -o "[0-9]*"); sed -i "s/geo-v$v/geo-v$((v+1))/" sw.js
cp sw.js "$D/sw.js"
git add -A && git commit -qm "$1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_017snxwacjhDWKiZVuYUooqz" && git push -q origin main && echo "Webseite aktualisiert (sw $((v+1)))"
