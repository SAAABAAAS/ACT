"""Arma index.html (un solo archivo, sin dependencias) a partir de las piezas de src/ y demo.json.
Uso:  python3 src/build.py   (desde la carpeta plataforma-demo)"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'src'
head = (src / 'head.html').read_text(encoding='utf-8')
symbols = (src / 'symbols.svg').read_text(encoding='utf-8')
core = (src / 'core.js').read_text(encoding='utf-8')
ui = (src / 'ui.js').read_text(encoding='utf-8')
demo = json.loads((root / 'demo.json').read_text(encoding='utf-8'))
demo_js = json.dumps(demo, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
html = head.replace('__SYMBOLS__', symbols).replace('__DEMO__', demo_js) + core + ui
(root / 'index.html').write_text(html, encoding='utf-8')
print(f'index.html generado ({len(html.encode())} bytes)')
