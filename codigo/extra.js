<script>
{
// Archivo que llegó con "Compartir"
if(location.search==='?compartido'&&window.caches){history.replaceState(null,'','./');caches.open('compartido').then(async c=>{const r=await c.match('archivo');if(!r)return;await c.delete('archivo');const f=await r.blob(),i=setInterval(()=>{const b=document.getElementById('imp');if(b.disabled)return;clearInterval(i);b.click();window.recibir(f)},100)}).catch(()=>{})}
const $=i=>document.getElementById(i),say=t=>{$('bmsg').textContent=t};
const hoy=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const entregar=async(f,ok)=>{
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return say(ok)}catch(e){if(e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);say(ok);
};
$('bxls').onclick=async()=>{
  const l=movimientos();if(!l.length)return say('Todavía no hay nada para exportar.');
  try{if(!window.XLSX)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='xlsx.js';s.onload=ok;s.onerror=no;document.head.append(s)});
    const h=XLSX.utils.json_to_sheet(l),w=XLSX.utils.book_new();h['!cols']=[11,28,16,13,9,10,13,11].map(wch=>({wch}));XLSX.utils.book_append_sheet(w,h,'Movimientos');
    await entregar(new File([XLSX.write(w,{type:'array',bookType:'xlsx'})],`pesito-${hoy()}.xlsx`,{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),'Planilla lista.')}catch{say('No se pudo armar la planilla. Probá de nuevo.')}
};
$('bsave').onclick=()=>{
  entregar(new File([JSON.stringify({app:'gastos',v:1,datos:respaldo.load()})],`pesito-${hoy()}.json`,{type:'application/json'}),'Copia lista.');
};
$('brest').onclick=()=>$('bfile').click();
$('bfile').onchange=async e=>{
  try{const j=JSON.parse(await e.target.files[0].text());if(j.app!=='gastos'||!j.datos||typeof j.datos!=='object')throw 0;respaldo.restore(j.datos);say('Copia restaurada.')}catch{say('Ese archivo no es una copia de esta app.')}
  e.target.value='';
};
}
</script>
