# Moves the inlined bundle after the body markup so the loading screen paints first.
import base64, re
p = 'dist/index.html'
html = open(p, encoding='utf-8').read()
m = re.search(r'<script type="module" crossorigin>.*?</script>', html, re.S)
assert m, 'bundle not found'
html = html[:m.start()] + html[m.end():]
i = html.rindex('</body>')
html = html[:i] + m[0] + html[i:]
shield = base64.b64encode(open('src/assets/art/shield.webp', 'rb').read()).decode()
html = html.replace('__SHIELD__', 'data:image/webp;base64,' + shield, 1)
open(p, 'w', encoding='utf-8').write(html)
