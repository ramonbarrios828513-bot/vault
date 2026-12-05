// v1552 · pedido del dueño: al pasar con Enter a la fecha siguiente, el casillero queda A LA VISTA (no tapado abajo ni debajo de la barra de arriba)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:560},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[5]; E.solo=1; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={1:{trab:1,e:'07:38',s:'22:00'}}; window.__pla.open(); }); await p.waitForTimeout(2200);
 // dejar la salida del domingo pegada abajo de la pantalla
 await p.evaluate(()=>{ const i=document.querySelector('#planilla .pl-tb > .pl-r[data-d="1"] input[data-k="s"]'); i.scrollIntoView({block:'end'}); }); await p.waitForTimeout(500);
 await p.focus('#planilla .pl-tb > .pl-r[data-d="1"] input[data-k="s"]'); await p.waitForTimeout(500); await p.keyboard.press('Enter'); await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>{ const a=document.activeElement, rc=a.getBoundingClientRect(); const row=a.closest&&a.closest('.pl-r[data-d]'); return {d:row&&row.dataset.d, k:a.dataset&&a.dataset.k, top:Math.round(rc.top), bot:Math.round(rc.bottom), vh:innerHeight}; });
 ok(r.d==='2','Enter pasa a la fecha 2 ('+r.k+'@'+r.d+')');
 ok(r.top>100&&r.bot<r.vh-20,'el casillero de la fecha 2 queda a la vista ('+r.top+'–'+r.bot+' de '+r.vh+' px)');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t756 FALLA'); process.exit(1); } })();
