// v1512 · Mientras se escriben horas en un día, la fila se queda quieta aunque algo mueva la pantalla
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1093,height:560},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); P.cur.emp=P.emps[3].id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 const top=()=>p.evaluate(()=>Math.round(document.querySelector('#planilla .pl-tb > .pl-r[data-d="2"]').getBoundingClientRect().top));
 await p.evaluate(()=>{ document.querySelector('#planilla .pl-r[data-d="2"] input[data-k="e"]').scrollIntoView({block:'end'}); }); await p.waitForTimeout(300);
 await p.focus('#planilla .pl-r[data-d="2"] input[data-k="e"]'); const t0=await top();
 for (const ch of '160') { await p.keyboard.type(ch); await p.waitForTimeout(120); }
 await p.evaluate(()=>{ document.getElementById('planilla').scrollTop-=1500; }); await p.waitForTimeout(400); const t1=await top();
 await p.keyboard.type('3'); await p.waitForTimeout(800); const t2=await top();
 ok(Math.abs(t1-t0)<=30&&Math.abs(t2-t0)<=40,'la fila vuelve a su lugar aunque la pantalla se mueva: '+[t0,t1,t2].join(' → '));
 await p.mouse.wheel(0,600); await p.waitForTimeout(400); const t3=await top(); ok(Math.abs(t3-t2)>100,'con la ruedita sí se puede mover: '+t3);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
