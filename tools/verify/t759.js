// v1557/v1564 · pedido del dueño: en la planilla inteligente, sábado en ROJO oscuro y domingo en VERDE oscuro (todo el fondo) (como en «Cheques a pagar») y un bloque «📅 Semana N» arriba de cada lunes para ver el mes en panorama; la fecha donde estás cargando sigue resaltada
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:700},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[5]; E.solo=1; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(2500);
 const bg=d=>p.evaluate(d=>{ const r=document.querySelector('#planilla .pl-tb > .pl-r[data-d="'+d+'"]'); return getComputedStyle(r).backgroundImage; },d);
 const sab=await bg('21'), dom=await bg('22'), lun=await bg('23');
 ok(/153, 27, 27/.test(sab),'v1564: sábado 21 todo en ROJO oscuro'); ok(/22, 101, 52/.test(dom),'domingo 22 en verde oscuro'); ok(!/22, 101, 52|153, 27, 27/.test(lun),'el lunes 23 no es verde (así se ve dónde empieza la semana)');
 const sem=await p.evaluate(()=>[...document.querySelectorAll('#planilla .pl-tb > .pl-r.pl-semi')].map(r=>r.dataset.d+'='+r.dataset.sem));
 ok(sem.some(x=>/^23=📅 Semana 5 · lunes 23 al domingo 29/.test(x))&&sem.some(x=>/^2=📅 Semana 2 · lunes 2 al domingo 8/.test(x)),'cada semana arranca con su bloque «📅 Semana N · lunes al domingo»: '+sem.join(' | '));
 await p.click('#planilla .pl-tb > .pl-r[data-d="21"] input[data-k="e"]'); await p.waitForTimeout(600);
 ok(!/22, 101, 52|153, 27, 27/.test(await bg('21')),'si estás cargando el sábado, se ve resaltado como «ESTÁS ACÁ»');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t759 FALLA'); process.exit(1); } })();
