import re,json,hashlib
h=open('base.html').read()
def r(a,b):
    global h
    assert h.count(a)==1,(h.count(a),a[:50]); h=h.replace(a,b)
h,n=re.subn(r'<meta name="claude:search"[^>]*>\n','',h); assert n==1
h,n=re.subn(r'<link rel="stylesheet" href="https://fonts[^>]*>','''<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" href="icon-192.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Pesito">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#111112" media="(prefers-color-scheme:dark)">''',h); assert n==1
r('<style>\n','<style>\n@font-face{font-family:Inter;src:url(inter.woff2) format("woff2");font-weight:100 900;font-display:swap}\n')
r('<!--DATOS-->','<h3>Tus datos</h3><button class="op" id="bxls">Exportar a Excel<small>Todo lo cargado hasta este mes</small></button><button class="op" id="bsave">Guardar copia<small>Para pasar tus datos a otro teléfono</small></button><button class="op" id="brest">Restaurar copia<small>Trae los datos de una copia guardada</small></button><p id="bmsg" role="status" class="hint" style="margin-top:8px"></p><input type="file" id="bfile" accept=".json,application/json" hidden>')
i=h.index('<script>\n{\n// Íconos'); h=h[:i]+'<script>\n'+open('local.js').read()+'</script>\n'+h[i:]
r('</body>',open('extra.js').read()+'</body>')
open('../docs/index.html','w').write(h)
open('../docs/manifest.webmanifest','w').write(json.dumps({"name":"Pesito: gastos y pagos","short_name":"Pesito","lang":"es","start_url":"./","scope":"./","display":"standalone","share_target":{"action":"./compartir","method":"POST","enctype":"multipart/form-data","params":{"title":"title","text":"text","files":[{"name":"archivo","accept":["application/pdf",".pdf","text/csv",".csv","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",".xlsx","application/vnd.ms-excel",".xls"]}]}},"background_color":"#111112","theme_color":"#111112","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False))
open('../docs/sw.js','w').write(open('sw.js').read().replace('VERSION',hashlib.sha1(h.encode()).hexdigest()[:8]))
