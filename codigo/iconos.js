// Genera los íconos de docs/ a partir de logo.svg
const {chromium}=require('playwright'),svg=require('fs').readFileSync(__dirname+'/logo.svg','utf8');
(async()=>{const b=await chromium.launch();for(const[n,s]of[['icon-192',192],['icon-512',512],['apple-touch-icon',180]]){const p=await b.newPage({viewport:{width:s,height:s}});await p.setContent(`<style>body{margin:0}svg{display:block;width:${s}px}</style>${svg}`);await p.screenshot({path:`${__dirname}/../docs/${n}.png`})}await b.close()})()
