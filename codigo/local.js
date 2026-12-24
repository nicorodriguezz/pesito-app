// Guardado en el propio teléfono, con la misma interfaz que usa la app
{
const KEY='gastos-v1';let subs=[];
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
const put=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch{throw{code:'quota_exceeded'}}};
const merge=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?merge(o[k]||{},b[k]):b[k];return o};
const fire=()=>{const d=load(),k=Object.keys(d).sort();subs.forEach(f=>f({docs:k.map(id=>({id,data:()=>d[id]})),empty:!k.length,metadata:{fromCache:false}}))};
const doc=(id=Date.now().toString(36)+Math.random().toString(36).slice(2,8))=>({id,
  set:async b=>{const d=load();d[id]=b;put(d);fire()},
  update:async b=>{const d=load();if(!d[id])throw{code:'invalid_argument'};d[id]=merge(d[id],b);put(d);fire()},
  delete:async()=>{const d=load();delete d[id];put(d);fire()}});
const db={collection:()=>({doc,onSnapshot:f=>{subs.push(f);setTimeout(fire)}})};
window.claude={use:async n=>n==='db'?db:n==='user'?{id:async()=>'yo'}:null};
addEventListener('storage',e=>{if(e.key===KEY)fire()});
window.respaldo={load,restore:d=>{put(merge(load(),d));fire()}};
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
