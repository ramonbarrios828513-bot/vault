// v1472 · (también si al cargar los datos la planilla salta al mes actual, vuelve al mes en que estabas) · Planilla: al 🔄 Actualizar vuelve al mismo funcionario, mismo mes y la misma fecha; si la cerraste, no se abre sola
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const id=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(e=>/ENRIQUETA/i.test(e.n))||P.emps[0]; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); return E.id; });
 await p.waitForTimeout(800); await p.click('#planilla .pl-r[data-d="20"]',{position:{x:30,y:10}}).catch(()=>{}); await p.waitForTimeout(5600);
 const before=await p.evaluate(()=>localStorage.getItem('pl-resume')); 
 await p.reload(); await p.waitForTimeout(1500); try{ await p.click('#heroPass',{timeout:3000}); await p.keyboard.type('1234'); await p.keyboard.press('Enter'); }catch(e){ console.log('sin pedido de clave'); } await p.waitForTimeout(1200); await p.evaluate(()=>{ try{ window.__pla.st().cur.mon='2026-12'; }catch(e){} }); await p.waitForTimeout(8500);
 const st=await p.evaluate(()=>{ const a=document.getElementById('planilla'); const P=window.__pla.st(); const r=document.querySelector('#planilla .pl-r[data-d="20"]'); const bb=r&&r.getBoundingClientRect(); return {open:!!(a&&!a.hidden), emp:P.cur.emp, mon:P.cur.mon, vis:bb?(bb.top<innerHeight&&bb.bottom>0):false}; });
 ok(st.open,'después de actualizar, la planilla se vuelve a abrir sola'); ok(st.emp===id&&st.mon==='2026-11','sigue en el mismo funcionario y el mismo mes'); ok(st.vis,'y muestra la misma fecha (día 20) en pantalla '+before);
 await p.evaluate(()=>{ const x=document.querySelector('#planilla [data-x], #planilla .pl-x, #planilla [data-plx]'); if(x) x.click(); else window.bigClose&&window.bigClose('planilla'); });
 await p.evaluate(()=>{ const b=document.querySelector('#planilla [data-pl="x"]'); b&&b.click(); }); await p.waitForTimeout(800); await p.waitForTimeout(1800); ok(await p.evaluate(()=>!localStorage.getItem('pl-resume')),'si cerrás la planilla, al actualizar ya no se abre sola');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
