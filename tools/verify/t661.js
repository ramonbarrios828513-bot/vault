// v1408 · botón amarillo «🖨️ Planillas de asistencia» arriba (junto a Calculadora / Rescate), visible aunque esté en «planilla por pasos»
const setup=require('./rvlib2.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}, pla:true});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1500); await p.evaluate(()=>{ document.querySelectorAll('.k-party,.ico-ov').forEach(x=>x.remove()); });
 const vis=await p.evaluate(()=>{ const x=document.querySelector('#planilla .pl-mbw [data-plasis]'); if(!x) return false; const r=x.getBoundingClientRect(); return r.width>0&&r.height>0; });
 ok(vis,'el botón de asistencia está arriba y se ve');
 await p.evaluate(()=>document.querySelector('#planilla .pl-mbw [data-plasis]').click()); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!document.querySelector('[data-as="rev"]')),'abre la planilla de asistencia con «👀 Revisar»');
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
