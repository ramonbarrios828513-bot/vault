// v1551 · regla del dueño: arriba, al lado del funcionario, el botón «🟢 ENCENDIDO · carga automática» / «⚪ APAGADO · carga manual»; tocarlo cambia el modo
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[5]; delete E.solo; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(2200);
 const st=()=>p.evaluate(()=>{ const b=document.querySelector('#planilla .who-bar .pl-solotop button'); const P=window.__pla.st(); const E=P.emps.find(x=>x.id===P.cur.emp); const r=b&&b.getBoundingClientRect(); return {txt:b&&b.textContent, solo:!!E.solo, top:r?Math.round(r.top):null}; });
 let a=await st(); ok(a.txt&&/APAGADO · carga manual/.test(a.txt)&&!a.solo,'arriba dice «'+a.txt+'»');
 ok(a.top!==null&&a.top<740,'se ve en la tarjeta del funcionario sin bajar ('+a.top+' px)');
 await p.evaluate(()=>document.querySelector('#planilla .who-bar .pl-solotop button').click()); await p.waitForTimeout(1500);
 a=await st(); ok(a.solo&&/ENCENDIDO · carga automática/.test(a.txt),'al tocarlo: «'+a.txt+'»');
 const low=await p.evaluate(()=>{ const b=document.querySelector('#planilla .pl-solo [data-plsolo]'); return b&&b.textContent; }); ok(/ENCENDIDO/.test(low||''),'el de abajo dice lo mismo: «'+low+'»');
 await p.evaluate(()=>document.querySelector('#planilla .who-bar .pl-solotop button').click()); await p.waitForTimeout(1500); a=await st(); ok(!a.solo&&/APAGADO/.test(a.txt),'otro toque lo apaga');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t755 FALLA'); process.exit(1); } })();
