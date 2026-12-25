// Guardado en el propio teléfono, con la misma interfaz que usa la app
{
const KEY='gastos-v1';let subs=[];
// Segunda copia automática, en otro lugar del teléfono (IndexedDB)
const idb=(modo,f)=>new Promise((ok,no)=>{const q=indexedDB.open('pesito-copia',1);q.onupgradeneeded=()=>q.result.createObjectStore('c');q.onerror=()=>no(q.error);
  q.onsuccess=()=>{const b=q.result,t=b.transaction('c',modo),r=f(t.objectStore('c'));t.oncomplete=()=>{b.close();ok(r.result)};t.onerror=t.onabort=()=>{b.close();no(t.error)}}});
const copiar=d=>idb('readwrite',s=>s.put(d,'ultima')).catch(()=>{});
const sano=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return!!d&&typeof d==='object'}catch{return false}};
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
const put=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch{throw{code:'quota_exceeded'}}copiar(d)};
const merge=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?merge(o[k]||{},b[k]):b[k];return o};
const fire=()=>{const d=load(),k=Object.keys(d).sort();subs.forEach(f=>f({docs:k.map(id=>({id,data:()=>d[id]})),empty:!k.length,metadata:{fromCache:false}}))};
const doc=(id=Date.now().toString(36)+Math.random().toString(36).slice(2,8))=>({id,
  set:async b=>{const d=load();d[id]=b;put(d);fire()},
  update:async b=>{const d=load();if(!d[id])throw{code:'invalid_argument'};d[id]=merge(d[id],b);put(d);fire()},
  delete:async()=>{const d=load();delete d[id];put(d);fire()}});
const db={collection:()=>({doc,onSnapshot:f=>{subs.push(f);setTimeout(fire)}})};
window.claude={use:async n=>n==='db'?db:n==='user'?{id:async()=>'yo'}:null};
addEventListener('storage',e=>{if(e.key===KEY)fire()});
window.archivos={put:(id,f)=>idb('readwrite',s=>s.put(f,'pdf:'+id)).then(()=>id),get:id=>idb('readonly',s=>s.get('pdf:'+id)).then(async f=>{if(!f)throw 0;return new Uint8Array(await f.arrayBuffer())}),del:id=>idb('readwrite',s=>s.delete('pdf:'+id))};
window.respaldo={load,restore:d=>{put(merge(load(),d));fire()}};
if(sano())copiar(load());
else idb('readonly',s=>s.get('ultima')).then(d=>{if(d){put(merge(d,load()));fire()}}).catch(()=>{});
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator){
  // Busca versiones nuevas al abrir y al volver a la app; recarga solo si no hay nada a medio cargar
  const sw=navigator.serviceWorker;let habia=!!sw.controller,nueva=false;
  const recargar=()=>{if(nueva&&!document.querySelector('dialog[open]')){nueva=false;location.reload()}};
  sw.addEventListener('controllerchange',()=>{if(habia){nueva=true;recargar()}habia=true});
  addEventListener('load',()=>sw.register('sw.js',{updateViaCache:'none'}).catch(()=>{}));
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){recargar();sw.getRegistration().then(r=>r?.update()).catch(()=>{})}});
}
}
