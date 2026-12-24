import re,json,hashlib
h=open('base.html').read()
def r(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:50]); h=h.replace(a,b)
h,n=re.subn(r'<meta name="claude:search"[^>]*>\n','',h); assert n==1
h,n=re.subn(r'<link rel="stylesheet" href="https://fonts[^>]*>','''<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Pesito">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#111112" media="(prefers-color-scheme:dark)">''',h); assert n==1
r('<style>\n','<style>\n@font-face{font-family:Inter;src:url(inter.woff2) format("woff2");font-weight:100 900;font-display:swap}\n#resp{margin-top:44px;color:var(--mut);font-size:14px}#resp p{margin:0 0 12px}\n')
r('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js','xlsx.js')
r('<div id="list"></div></section>','<div id="list"></div><div id="resp"><p>Tus datos se guardan solo en este teléfono. Guardá una copia cada tanto por si lo cambiás o se pierde.</p><div class="chips"><button id="bsave">Guardar copia</button><button id="brest">Restaurar copia</button></div><p id="bmsg" role="status" style="margin-top:10px"></p><input type="file" id="bfile" accept=".json,application/json" hidden></div></section>')
i=h.index('<script>\n{\n// Íconos'); h=h[:i]+'<script>\n'+open('local.js').read()+'</script>\n'+h[i:]
r('<title>Gastos y vencimientos</title>','<title>Pesito: gastos y pagos</title>')
r('<h1>Gastos y vencimientos</h1>','<h1>Pesito</h1>')
r('</body>',open('extra.js').read()+'</body>')
open('../docs/index.html','w').write(h)
open('../docs/manifest.webmanifest','w').write(json.dumps({"name":"Pesito: gastos y pagos","short_name":"Pesito","lang":"es","start_url":"./","scope":"./","display":"standalone","background_color":"#ffffff","theme_color":"#ffffff","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False))
open('../docs/sw.js','w').write(open('sw.js').read().replace('VERSION',hashlib.sha1(h.encode()).hexdigest()[:8]))
