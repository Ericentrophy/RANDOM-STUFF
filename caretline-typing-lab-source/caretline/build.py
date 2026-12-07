#!/usr/bin/env python3
"""Inline css/ and js/ into single-file builds: dist/typing-trainer.html (standalone) and dist/page.html (hosted)."""
import re, pathlib

root = pathlib.Path(__file__).resolve().parent
src = (root / 'index.html').read_text()
src = src.replace('<link rel="stylesheet" href="css/styles.css">',
                  '<style>\n' + (root / 'css/styles.css').read_text() + '</style>')
src = re.sub(r'<script src="(js/[\w.]+)"></script>',
             lambda m: '<script>\n' + (root / m.group(1)).read_text() + '</script>', src)
out = root / 'dist'
out.mkdir(exist_ok=True)
(out / 'typing-trainer.html').write_text(src)
page = re.sub(r'<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport"[^>]*>\n',
              '<meta name="claude:viewport-fit-sides" content="cover">\n', src)
page = page.replace('</head>\n<body>\n', '').replace('</body>\n</html>\n', '')
(out / 'page.html').write_text(page)
print('built', out)
