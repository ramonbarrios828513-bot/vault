// v1482 · lista de YA PROCESADOS (verde) y FALTAN PROCESAR (rojo) con sucursal + resumen por sucursal; tocar un nombre lo abre
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const ids=await p.evaluate(()=>{ const P=window.__pla.st(); P.emps.forEach(E=>{ if(E.proc) delete E.proc['2026-11']; }); [1,3].forEach(i=>{ const E=P.emps[i]; E.proc=E.proc||{}; E.proc['2026-11']={t:Date.now(),by:'Ramón'}; }); P.cur.emp=P.emps[0].id; P.cur.mon='2026-11'; window.__pla.open(); return [P.emps[1].id,P.emps[3].id,P.emps[1].n]; }); await p.waitForTimeout(1500);
 const t=await p.evaluate(()=>{ const x=document.querySelector('#planilla .plk-bar'); return x?x.innerText.replace(/\s+/g,' '):''; }); console.log(t.slice(0,400));
 ok(/YA PROCESADOS \(guardados firme\): 2 de/.test(t),'dice cuántos ya están procesados');
 ok(/FALTAN PROCESAR: \d+/.test(t),'dice cuántos faltan');
 ok(/Por sucursal:/.test(t)&&/✅ \d+ \/ \d+/.test(t),'resumen por sucursal');
 const g=await p.$$eval('#planilla .plk-bar .plk-chok',bs=>bs.map(b=>b.dataset.plkgo)); ok(g.length===2&&g.includes(ids[0])&&g.includes(ids[1]),'los procesados salen en verde');
 await p.evaluate(()=>{ const b=document.querySelector('#planilla .plk-bar .plk-chok'); b.scrollIntoView({block:'center'}); }); await p.waitForTimeout(300); await p.screenshot({path:'/tmp/claude-0/proc.png'});
 await p.click('#planilla .plk-bar .plk-chok >> nth=0'); await p.waitForTimeout(1200); ok(g.includes(await p.evaluate(()=>window.__pla.st().cur.emp)),'tocar un procesado lo abre');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t713'); await b.close(); process.exit(fail?1:0); })();
