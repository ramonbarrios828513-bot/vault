// v1467 · Planilla: domingo trabajado (07:00–22:00 = 15 h) muestra «☀️ domingo … se paga aparte Gs 200.000», no «feriado Gs 0»
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(e=>/ENRIQUETA/i.test(e.n))||P.emps[0]; E.valDom=200000; E.days=E.days||{}; E.days['2026-11']=E.days['2026-11']||{}; E.days['2026-11']['8']={e:'07:00',s:'22:00'}; P.cur=P.cur||{}; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); });
 await p.waitForTimeout(1200);
 const t=await p.evaluate(()=>{ const r=document.querySelector('#planilla .pl-r[data-d="8"] .sp'); return r?r.textContent:''; });
 ok(/domingo/.test(t)&&/200\.000/.test(t)&&!/feriado/.test(t),'la fila del domingo 8 dice: '+t);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
