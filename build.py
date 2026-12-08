#!/usr/bin/env python3
"""Inline css/, js/, and SVG favicon into single-file builds: dist/typing-trainer.html (standalone offline) and dist/page.html (hosted)."""
import base64, pathlib, re

root = pathlib.Path(__file__).resolve().parent
src = (root / 'index.html').read_text(encoding='utf-8')

# Standalone HTML works offline directly via file:// without relative manifest/icon/SW dependencies
icon_svg = (root / 'assets/icon.svg').read_bytes()
icon_uri = 'data:image/svg+xml;base64,' + base64.b64encode(icon_svg).decode('ascii')

src = src.replace('<link rel="manifest" href="manifest.webmanifest">\n', '')
src = src.replace('<link rel="icon" type="image/svg+xml" href="assets/icon.svg">',
                  f'<link rel="icon" type="image/svg+xml" href="{icon_uri}">')
src = src.replace('<link rel="icon" type="image/png" sizes="192x192" href="assets/icon-192.png">\n', '')
src = src.replace('<link rel="apple-touch-icon" sizes="180x180" href="assets/icon-180.png">\n', '')
src = src.replace('<link rel="stylesheet" href="css/styles.css">',
                  '<style>\n' + (root / 'css/styles.css').read_text(encoding='utf-8') + '</style>\n<script>window.__CL_STANDALONE__=true;</script>')
src = re.sub(r'<script src="(js/[\w.]+)"></script>',
             lambda m: '<script>\n' + (root / m.group(1)).read_text(encoding='utf-8') + '</script>', src)

out = root / 'dist'
out.mkdir(exist_ok=True)
(out / 'typing-trainer.html').write_text(src, encoding='utf-8')

page = re.sub(r'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport"[^>]*>\n',
              '<meta name="claude:viewport-fit-sides" content="cover">\n', src)
page = page.replace('</head>\n<body>\n', '').replace('</body>\n</html>\n', '')
(out / 'page.html').write_text(page, encoding='utf-8')
print('built', out)
