// v1480 · el funcionario y el mes solo cambian a mano: si la nube / otro aparato / una versión nueva los cambia solos, vuelven a donde los dejaste
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>{ window.__plKeepOff=false; }); 
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const ids=await p.evaluate(()=>window.__pla.st().emps.map(e=>e.id));
 const cur=()=>p.evaluate(()=>{ const P=window.__pla.st(); return P.cur.emp+'|'+P.cur.mon; });
 // elijo a mano: funcionario 3 y noviembre
 await p.selectOption('#plEmp',ids[2]); await p.waitForTimeout(1200);
 const m0=await p.evaluate(()=>window.__pla.st().cur.mon); if(m0!=='2026-11'){ await p.evaluate(()=>{ window.__plKeepOff=true; const P=window.__pla.st(); P.cur.mon='2026-11'; window.__pla.open(); window.__plKeepOff=false; }); await p.waitForTimeout(1200); await p.selectOption('#plEmp',ids[2]); await p.waitForTimeout(1200); }
 const mine=await cur(); ok(mine===ids[2]+'|2026-11','elegí a mano el funcionario 3 y noviembre');
 await p.waitForTimeout(4500);
 // la nube (o una versión nueva) cambia solo a otro funcionario y a diciembre, sin que toque nada
 await p.evaluate((id)=>{ const P=window.__pla.st(); P.cur.emp=id; P.cur.mon='2026-12'; window.__pla.open(); },ids[0]); await p.waitForTimeout(1500);
 ok(await cur()===mine,'si cambian solos, vuelven a donde los dejé ('+(await cur())+')');
 // recargar la página (como 🔄 Actualizar)
 await p.reload(); await p.waitForTimeout(1500); try{ await p.click('#heroPass',{timeout:3000}); await p.keyboard.type('1234'); await p.keyboard.press('Enter'); }catch(e){} await p.waitForTimeout(1500);
 await p.evaluate(()=>{ window.__plKeepOff=false; const P=window.__pla.st(); P.cur.mon='2026-12'; }); await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(2500);
 ok(await cur()===mine,'después de actualizar sigue en el mismo funcionario y en noviembre');
 // cambio a mano a otro funcionario: eso sí se respeta
 await p.click('#plEmp'); await p.keyboard.press('Escape'); await p.selectOption('#plEmp',ids[4]); await p.waitForTimeout(1500); ok((await cur()).startsWith(ids[4]+'|'),'cuando lo cambio yo, cambia');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t712'); await b.close(); process.exit(fail?1:0); })();
