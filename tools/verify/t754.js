// v1550 · pedido del dueño: botón fijo «📅 Ir a las fechas para cargar» que lleva a la tabla de fechas y al botón del modo sin cargar fechas (encender/apagar); se esconde cuando ya estás ahí
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); P.cur.emp=P.emps[5].id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(2000);
 await p.evaluate(()=>{ const pl=document.getElementById('planilla'); (pl.querySelector('.pl-filt')||pl).scrollIntoView({block:'start'}); }); await p.waitForTimeout(1500);
 const v=()=>p.evaluate(()=>{ const b=document.getElementById('plGoTb'); const s=document.querySelector('#planilla .pl-solo'); const sr=s&&s.getBoundingClientRect(); return {btn:!!(b&&b.style.display!=='none'), solo:sr?Math.round(sr.top):null}; });
 let a=await v(); ok(a.btn,'arriba de todo se ve el botón «📅 Ir a las fechas para cargar»');
 await p.evaluate(()=>document.getElementById('plGoTb').click()); await p.waitForTimeout(1500);
 a=await v(); ok(a.solo!==null&&a.solo>=200&&a.solo<500,'al tocarlo queda a la vista el botón de encender/apagar y debajo las fechas ('+a.solo+' px)');
 await p.waitForTimeout(1400); a=await v(); ok(!a.btn,'en las fechas el botón se esconde');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t754 FALLA'); process.exit(1); } })();
