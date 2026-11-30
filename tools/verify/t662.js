// v1409 · 🚪 Desvincular desde «Revisar horarios y sucursales»: no se imprime más, no se borra nada
const setup=require('./rvlib2.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}, pla:true});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1500); await p.evaluate(()=>{ document.querySelectorAll('.k-party,.ico-ov').forEach(x=>x.remove()); });
 const n0=await p.evaluate(()=>window.__pla.st().emps.filter(x=>!x.baja&&x.mod!=='externo').length);
 await p.evaluate(()=>document.querySelector('#planilla .pl-mbw [data-plasis]').click()); await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelector('[data-as="rev"]').click()); await p.waitForTimeout(500);
 const id=await p.evaluate(()=>document.querySelector('[data-rvb]').dataset.rvb);
 await p.evaluate(()=>document.querySelector('[data-rvb]').click()); await p.waitForTimeout(300);
 await p.evaluate(()=>{ document.querySelector('.ask-in').value='15/11/2026'; document.querySelector('[data-ak=yes]').click(); }); await p.waitForTimeout(500);
 const E=await p.evaluate(id=>{ const E=window.__pla.st().emps.find(x=>x.id===id); return {b:E.baja,e:E.estado}; },id);
 ok(E.b==='2026-11-15'&&E.e==='DE BAJA','queda de baja desde el 15/11/2026 (no se borra)');
 ok(await p.evaluate(id=>!document.querySelector('[data-rvb="'+id+'"]'),id),'desaparece de la lista para imprimir');
 const t=await p.evaluate(()=>document.querySelector('[data-rv="pr"]').textContent); ok(t.includes(String(n0-1)),'imprime uno menos: '+t);
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
