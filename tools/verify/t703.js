// v1473 · Planilla nov-2026 de una tarde-noche que vino todos los días: sin descuento de 8 h y con la línea «Diferencia nocturna» visible en el resultado
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(e=>/ENRIQUETA/i.test(e.n))||P.emps[0]; E.solo=true; E.sal=3044000; E.valDom=200000; for(let k=0;k<7;k++) E.sch[k]={e:'15:00',s:'23:00',off:k===0}; E.days['2026-11']={'8':{e:'07:00',s:'22:00'},'22':{e:'07:00',s:'22:00'}}; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); });
 await p.waitForTimeout(1300);
 const t=await p.evaluate(()=>{ const x=document.querySelector('#planilla .pl-pay'); return x?x.innerText:''; });
 ok(/Diferencia nocturna 30% \(75:00/.test(t)&&/285\.375/.test(t),'el resultado muestra «Diferencia nocturna 30 % (75:00 …) + Gs 285.375»');
 ok(!/Horas faltantes/.test(t),'no aparece «Horas faltantes» (vino todos sus días)');
 const hrs=await p.evaluate(()=>{ const h=document.querySelector('#planilla .pl-hrs'); return h?h.innerText:''; }); ok(!/se descuentan 08:00/.test(hrs),'el encabezado ya no dice «se descuentan 08:00»');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
