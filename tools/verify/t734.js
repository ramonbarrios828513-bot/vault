// v1521 · Mientras noviembre no esté cerrado (todos procesados) no se puede pasar a diciembre: vuelve solo a noviembre y avisa; los meses anteriores (auditar) sí se pueden ver
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ process.env.PLKEEP='1'; const {b,p,errs}=await setup({vp:{width:1200,height:800},pla:1});
 await p.evaluate(()=>{ window.__plKeepOff=false; window.__pla.open(); }); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); P.cur.emp=P.emps[0].id; P.cur.mon='2026-12'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1800);
 const r=await p.evaluate(()=>[window.__pla.st().cur.mon, document.getElementById('toast')?document.getElementById('toast').textContent:''].join(' | '));
 ok(/^2026-11 \| .*todavía no está cerrado/.test(r),'diciembre con noviembre abierto: vuelve a noviembre y avisa: '+r.slice(0,140));
 /* el cambio lo hace la persona: un toque real antes (v1524 solo acepta cambios con toque/tecla de verdad) */ await p.keyboard.press('Shift'); await p.evaluate(()=>{ const P=window.__pla.st(); window.__plMonUser=Date.now(); P.cur.mon='2026-08'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 ok(await p.evaluate(()=>window.__pla.st().cur.mon)==='2026-08','un mes anterior (para auditar) sí se puede ver');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
