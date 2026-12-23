# Baut index.html aus src/app.html und den Lektionsdateien src/l-*.js
from pathlib import Path
d=Path(__file__).parent
order=['karten','erde','klima','land','mensch']
parts=[(d/f'src/l-{n}.js').read_text() for n in order if (d/f'src/l-{n}.js').exists()]
js='\n'.join(p.rstrip().rstrip(',')+',' for p in parts)
html=(d/'src/app.html').read_text().replace('/*@@LESSONS@@*/',js).replace('/*@@KARTE@@*/',(d/'src/karte.js').read_text()).replace('/*@@BILDER@@*/',(d/'src/bilder.js').read_text())
(d/'index.html').write_text(html)
print('index.html gebaut:',len(html),'Zeichen')
