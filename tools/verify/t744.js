// v1536 · «💾 Aplicar y guardar firme» pasa al funcionario a YA PROCESADOS (verde)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const id=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={2:{e:'08:00',s:'17:00'}}; if(E.proc) delete E.proc['2026-11']; window.__pla.save&&window.__pla.save(); window.__pla.open(); return E.id; }); await p.waitForTimeout(2000);
 const n0=await p.evaluate(()=>{ const m=document.body.innerText.match(/YA PROCESADOS[^:]*:\s*(\d+)/); return m?+m[1]:-1; });
 const has=await p.evaluate(()=>{ const b=document.querySelector('[data-plseal="save"]'); if(!b) return false; b.click(); return true; }); await p.waitForTimeout(1500);
 ok(has,'está el botón «Aplicar y guardar firme»');
 const n1=await p.evaluate(()=>{ const m=document.body.innerText.match(/YA PROCESADOS[^:]*:\s*(\d+)/); return m?+m[1]:-1; });
 ok(n1===n0+1,'YA PROCESADOS sube de '+n0+' a '+n1);
 ok(await p.evaluate((id)=>{ const E=window.__pla.st().emps.find(e=>e.id===id); return !!(E.proc&&E.proc['2026-11']); },id),'quedó marcado procesado');
 ok(errs.length===0,'sin errores '+errs.join('|')); console.log(fail?'HAY FALLAS':'TODO OK'); await b.close(); process.exit(fail?1:0); })();
