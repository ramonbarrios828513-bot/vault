// v1549 · regla del dueño: los avisos del «🔎 Control» (Día X sin cargar…) van ocultos; botón «👁 Visualizar todo» / «🙈 Ocultar» como el resumen
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-10'; E.days=E.days||{}; E.days['2026-10']={}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000);
 const st=()=>p.evaluate(()=>{ const d=document.querySelector('#planilla .pl-sumx .pl-sxdt'); if(!d) return null; const it=d.querySelector('.wr'), bt=document.querySelector('#planilla .pl-sumx [data-plsxtg]'); return {open:!d.hidden, sum:bt&&bt.textContent, vis:!!(it&&it.offsetParent)}; });
 let a=await st(); ok(a&&!a.open&&!a.vis&&/Visualizar todo/.test(a.sum),'los avisos aparecen ocultos con el botón «'+(a&&a.sum)+'»');
 await p.evaluate(()=>document.querySelector('#planilla .pl-sumx [data-plsxtg]').click()); await p.waitForTimeout(400); a=await st(); ok(a&&a.open&&a.vis&&/Ocultar/.test(a.sum),'con un toque se ven y el botón dice «'+(a&&a.sum)+'»');
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1200); a=await st(); ok(a&&a.open,'si los dejé abiertos, siguen abiertos al redibujar');
 await p.evaluate(()=>document.querySelector('#planilla .pl-sumx [data-plsxtg]').click()); await p.waitForTimeout(400); a=await st(); ok(a&&!a.open,'otro toque los oculta');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t753 FALLA'); process.exit(1); } })();
