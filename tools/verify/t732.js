// v1518 · El aviso «figuraba como híbrido/extendido» no sale si el funcionario ya tiene turno asignado en la ficha
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1200,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const vis=()=>p.evaluate(()=>{ const w=document.querySelector('#planilla .pl-nohib'); return !!(w&&w.getClientRects().length&&/híbrido\/extendido/.test(w.textContent)); });
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.tipo='hib'; delete E.turDesde; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 ok(await vis(),'sin turno en la ficha: avisa');
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; E.turDesde={tur:'t1',mon:'2026-11'}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 ok(!(await vis()),'con turno asignado en la ficha: ya no avisa');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
