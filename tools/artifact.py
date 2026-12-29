#!/usr/bin/env python3
"""Erzeugt aus dem Repository die Fassung für das claude.ai-Artefakt.

Aufruf: python3 tools/artifact.py ZIELORDNER
Unterschied zur App: Alles für die Installation auf dem Home-Bildschirm fällt weg.
Prüft außerdem, ob jede Datei aus index.html vorhanden ist und auch in sw.js steht.
"""
import re, shutil, sys
from pathlib import Path

root, out = Path(__file__).resolve().parent.parent, Path(sys.argv[1])
h = (root / 'index.html').read_text(encoding='utf8')
names = re.findall(r'(?:src|href)="((?:js|css)/[\w-]+\.(?:js|css))"', h)
sw = (root / 'sw.js').read_text(encoding='utf8')
for f in names:
    assert (root / f).is_file(), f'{f} fehlt'
    assert f"'{Path(f).stem}'" in sw, f'{f} fehlt in sw.js'
h = re.sub(r'<meta name="(description|apple-[^"]*|mobile-web-app-[^"]*)"[^>]*>\n', '', h)
h = re.sub(r'<link rel="(manifest|apple-touch-icon|icon)"[^>]*>\n', '', h)
h = h.replace('<link rel="stylesheet" href="app/app.css">\n', '').replace('<script src="app/app.js"></script>\n', '')
assert 'app/' not in h, 'Es ist noch ein Verweis auf app/ übrig'
out.mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(h, encoding='utf8')
for f in names:
    (out / f).parent.mkdir(exist_ok=True)
    shutil.copy(root / f, out / f)
shutil.copytree(root / 'fonts', out / 'fonts', dirs_exist_ok=True)
print(len(names), 'Dateien und index.html liegen in', out)
