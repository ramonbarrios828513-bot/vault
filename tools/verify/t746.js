// v1538 · «Lista de todos» no muestra a los dados de baja antes del mes; sí al que se va dentro del mes
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const ids=await p.evaluate(()=>{ const P=window.__pla.st(); P.cur.mon='2026-11'; const A=P.emps[1], B=P.emps[2]; A.estado='DE BAJA'; A.baja='2026-10-15'; B.estado='DE BAJA'; B.baja='2026-11-20'; P.cur.lst=true; window.__pla.save&&window.__pla.save(); window.__pla.open(); return [A.id,B.id]; }); await p.waitForTimeout(2000);
 const r=await p.evaluate((ids)=>({a:!!document.querySelector('.pl-lst tr[data-plid="'+ids[0]+'"]'), b:!!document.querySelector('.pl-lst tr[data-plid="'+ids[1]+'"]'), n:document.querySelectorAll('.pl-lst tbody tr').length}),ids);
 ok(r.n>0,'la lista se ve ('+r.n+' filas)'); ok(!r.a,'el de baja en octubre no aparece'); ok(r.b,'el que se va el 20/11 sigue (cobra noviembre)');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(fail?'HAY FALLAS':'TODO OK'); await b.close(); process.exit(fail?1:0); })();
