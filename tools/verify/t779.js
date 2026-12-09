// v1600 · el botón flotante «Ir a las fechas para cargar» ya no aparece (tapaba los botones de pago)
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768}});
 await p.evaluate(()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'a',cod:'F001',n:'UNO',sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{},con:{}}]; P.cur=P.cur||{}; P.cur.emp='a'; P.cur.mon=mon; window.__pla.open(); });
 await p.waitForTimeout(1500); await p.evaluate(()=>{ document.getElementById('planilla').scrollTop=3000; }); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>{ const x=document.getElementById('plGoTb'); return !x || x.offsetParent===null; }),'no se ve el botón flotante');
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
