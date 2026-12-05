// v1533 · entrada 4 cifras → salta sola a «sale a descansar»; UN Enter pasa al siguiente vacío y otro a la salida; medir tiempo
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:620},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000);
 const d=await p.evaluate(()=>[...document.querySelectorAll('#planilla .pl-tb > .pl-r[data-d]')].find(r=>r.querySelector('input[data-k="e"]')&&!r.querySelector('input[data-k="e"]').disabled&&!r.classList.contains('pl-lk')).dataset.d);
 const f=()=>p.evaluate(()=>{ const a=document.activeElement; return a.dataset.k+'@'+(a.closest('.pl-r')||{dataset:{}}).dataset.d; });
 await p.focus('#planilla .pl-r[data-d="'+d+'"] input[data-k="e"]'); await p.keyboard.type('1352'); await p.waitForTimeout(600);
 ok(await f()==='sd@'+d,'tras la entrada, el cursor está en «sale a descansar»');
 let t=Date.now(); await p.keyboard.press('Enter'); const f1=await f(); const ms1=Date.now()-t; ok(f1==='vd@'+d,'UN Enter pasa a «vuelve» ('+f1+', '+ms1+' ms)');
 t=Date.now(); await p.keyboard.press('Enter'); const f2=await f(); const ms2=Date.now()-t; ok(f2==='s@'+d,'UN Enter pasa a la salida ('+f2+', '+ms2+' ms)');
 await p.waitForTimeout(300); for (const ch of '2212') { await p.keyboard.type(ch); await p.waitForTimeout(90); } await p.waitForTimeout(1200); const g=await p.evaluate((d)=>{const P=window.__pla.st(),E=P.emps.find(e=>e.id===P.cur.emp);return (E.days['2026-11']||{})[d]||{};},d); ok(g.e==='13:52'&&g.s==='22:12','quedó guardado 13:52 a 22:12 ('+g.e+' '+g.s+')'); ok((await f()).startsWith('e@'),'después de la salida el cursor pasa a la entrada del día siguiente ('+(await f())+')'); ok(errs.length===0,'sin errores '+errs.join('|')); console.log(fail?'HAY FALLAS':'TODO OK'); await b.close(); })();
