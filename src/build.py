import base64, pathlib
s = pathlib.Path(__file__).parent

def face(family, name, weights, rng):
    data = base64.b64encode((s / name).read_bytes()).decode()
    return (f"@font-face{{font-family:{family};font-style:normal;font-weight:{weights};font-display:swap;"
            f"src:url(data:font/woff2;base64,{data}) format('woff2');unicode-range:{rng}}}\n")

LATIN = 'U+0000-00FF,U+2000-206F,U+2122'
EXT = 'U+0100-024F,U+20A0-20C0'
fonts = (face('Manrope', 'manrope.woff2', '200 800', LATIN) + face('Manrope', 'manrope-ext.woff2', '200 800', EXT)
         + face('Outfit', 'outfit.woff2', '100 900', LATIN) + face('Outfit', 'outfit-ext.woff2', '100 900', EXT))
html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>S Fagge Motors | Cars for sale in Fagge, Kano</title>
<meta name="description" content="Brand new, foreign used and fairly used cars at S Fagge Motors, Abdullahi Bayero Road, Fagge, Kano.">
<meta name="theme-color" content="#0d0a0a">
<style>
{fonts}{(s / 'style.css').read_text()}</style></head><body><div id="app"></div><script>
{(s / 'app.js').read_text()}</script></body></html>'''
(s.parent / 'index.html').write_text(html)
