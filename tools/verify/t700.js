// v1471 · Planilla: resumen del mes (cobra, descuentos, NETO) justo antes de «Aplicar y guardar firme», con «👁 Visualizar todo»
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(e=>/ENRIQUETA/i.test(e.n))||P.emps[0]; E.days=E.days||{}; E.days['2026-11']=Object.assign(E.days['2026-11']||{},{'8':{e:'07:00',s:'22:00'}}); P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); });
 await p.waitForTimeout(1200);
 const t=await p.evaluate(()=>{ const s=document.querySelector('#planilla .pl-msum'); return s?s.innerText:''; });
 ok(/Resumen de ENRIQUETA/.test(t)&&/NETO: ₲ [\d.]+/.test(t)&&/Visualizar todo/.test(t),'arriba de «Guardar firme» está el resumen con el NETO y el botón «👁 Visualizar todo»: '+t.slice(0,160));
 const pos=await p.evaluate(()=>{ const s=document.querySelector('#planilla .pl-msum'), r=document.querySelector('#planilla .pl-seal-r'); return s&&r&&(s.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0; }); ok(pos===1,'el resumen va justo antes de «Aplicar y guardar firme»');
 await p.click('#planilla [data-plsum]'); await p.waitForTimeout(300);
 const t2=await p.evaluate(()=>{ const d=document.querySelector('#planilla .pl-msumd'); return d&&!d.hidden?d.innerText:''; });
 ok(/Lo que cobra/.test(t2)&&/DOMINGOS|Domingos/.test(t2)&&/NETO A COBRAR/.test(t2),'«Visualizar todo» muestra cada concepto (incluye el domingo) y el neto');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
