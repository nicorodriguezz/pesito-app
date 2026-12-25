const C='gastos-80dcf33c',F=['./','index.html','inter.woff2','xlsx.js','pdf.js','pdf.worker.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gastos-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  // "Compartir" desde otra app (Android): guarda el archivo un momento y abre Pesito
  if(e.request.method==='POST'&&new URL(e.request.url).pathname.endsWith('/compartir')){e.respondWith((async()=>{const f=(await e.request.formData()).get('archivo');if(f)await(await caches.open('compartido')).put('archivo',new Response(f));return Response.redirect('./?compartido',303)})());return}
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(e.request.mode==='navigate'
    ?fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./'))
    :caches.match(e.request).then(r=>r||fetch(e.request)));
});
