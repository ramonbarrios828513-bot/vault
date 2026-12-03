// v1471 · Planilla: en el total del mes, Domingos y Feriados solo aparecen si hubo; si no, queda congelado «🔒 sin feriados»
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(e=>/ENRIQUETA/i.test(e.n))||P.emps[0]; E.days=E.days||{}; E.days['2026-11']={'8':{e:'07:00',s:'22:00'},'9':{e:'15:00',s:'23:00'}}; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); });
 await p.waitForTimeout(1000); const t=await p.evaluate(()=>(document.querySelector('#planilla .pl-foot')||{}).innerText||'');
 ok(/Domingos/.test(t),'hubo un domingo trabajado: se muestra Domingos'); ok(!/🎌 Feriados/.test(t)&&/sin feriados/.test(t),'no hubo feriados: no se muestra el cuadro de Feriados, queda «🔒 sin feriados»');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
