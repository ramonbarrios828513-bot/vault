// v1524 · Al abrir/actualizar vuelve al funcionario y al mes donde lo dejaste, aunque toques algo enseguida
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ process.env.PLKEEP='1'; const {b,p,errs}=await setup({vp:{width:1200,height:800},pla:1});
 const ids=await p.evaluate(()=>{ window.__plKeepOff=false; const P=window.__pla.st(); return [P.emps[0].id,P.emps[3].id]; });
 await p.evaluate((ids)=>{ localStorage.setItem('pl-mine',JSON.stringify({emp:ids[1],mon:'2026-11',t:Date.now()})); const P=window.__pla.st(); P.cur.emp=ids[0]; P.cur.mon='2026-11'; },ids);
 await p.mouse.click(600,400); await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>window.__pla.st().cur.emp); ok(r===ids[1],'tocando algo al abrir igual vuelve al funcionario donde estaba: '+r);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
