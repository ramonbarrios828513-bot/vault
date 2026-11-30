// v1407 · 👀 antes de imprimir las planillas de asistencia: revisar horario y sucursal de cada uno y arreglar ahí mismo
const setup=require('./rvlib2.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}, pla:true});
 await p.evaluate(()=>{ const P=window.__pla.st(), E=P.emps[2]; E.suc=''; E.tipo='ext'; });
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1200); await p.evaluate(()=>{ document.querySelectorAll('.k-party,.ico-ov').forEach(x=>x.remove()); });
 await p.evaluate(()=>document.querySelector('#planilla [data-plasis]').click()); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!document.querySelector('[data-as="rev"]')),'la planilla de asistencia tiene «👀 Revisar horarios y sucursales»');
 ok(await p.evaluate(()=>{ const d=new Date(); if(d.getDate()>=20) d.setMonth(d.getMonth()+1,1); return document.getElementById('asMon').value===d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }),'propone el mes que viene (desde el día 20)');
 await p.evaluate(()=>document.querySelector('[data-as="rev"]').click()); await p.waitForTimeout(600);
 const t=await p.evaluate(()=>document.querySelector('.ico-ov:last-of-type').innerText); ok(/para revisar/.test(t)&&/sin sucursal/.test(t),'marca en rojo al que no tiene sucursal / figura como extendido');
 const id=await p.evaluate(()=>window.__pla.st().emps[2].id);
 await p.evaluate(id=>{ const o=document.querySelector('.ico-ov:last-of-type'); const s=o.querySelector('[data-rvs="'+id+'"]'); s.value=[...s.options].map(x=>x.value).find(Boolean); const tt=o.querySelector('[data-rvt="'+id+'"]'); tt.value=[...tt.options].map(x=>x.value).find(Boolean); o.querySelector('[data-rva="'+id+'"]').click(); },id); await p.waitForTimeout(600);
 const E=await p.evaluate(id=>{ const E=window.__pla.st().emps.find(x=>x.id===id); return {suc:E.suc, tur:E.turDesde&&E.turDesde.tur}; },id); ok(!!E.suc && !!E.tur,'✅ Aplicar guarda sucursal y turno: '+JSON.stringify(E));
 ok(await p.evaluate(()=>/\[data-rv="pr"\]/.test('')||!!document.querySelector('[data-rv="pr"]')),'tiene «🖨️ Imprimir» al final de la revisión');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(fail?'✘ t660 con fallas':'✔ t660 OK'); await b.close(); process.exit(fail?1:0); })();
