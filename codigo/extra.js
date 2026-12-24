<script>
{
const $=i=>document.getElementById(i),say=t=>{$('bmsg').textContent=t};
$('bsave').onclick=async()=>{
  const d=new Date(),n=`pesito-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`,f=new File([JSON.stringify({app:'gastos',v:1,datos:respaldo.load()})],n,{type:'application/json'});
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return say('Copia lista.')}catch(e){if(e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);say('Copia descargada.');
};
$('brest').onclick=()=>$('bfile').click();
$('bfile').onchange=async e=>{
  try{const j=JSON.parse(await e.target.files[0].text());if(j.app!=='gastos'||!j.datos||typeof j.datos!=='object')throw 0;respaldo.restore(j.datos);say('Copia restaurada.')}catch{say('Ese archivo no es una copia de esta app.')}
  e.target.value='';
};
}
</script>
