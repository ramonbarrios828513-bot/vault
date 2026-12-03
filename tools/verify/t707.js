// v1477 · el mes se cambia solo a mano y con confirmación; cartel grande del mes; aviso si el mes anterior no está procesado
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps.forEach(E=>{ E.proc=E.proc||{}; delete E.proc['2026-11']; delete E.proc['2026-10']; }); P.cur.emp=P.emps[0].id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(1200);
 const mon=()=>p.evaluate(()=>window.__pla.st().cur.mon); const ban=()=>p.evaluate(()=>{ const x=document.querySelector('#planilla .pl-monbig'); return x?x.innerText:''; });
 ok(/ESTÁS CARGANDO: NOVIEMBRE 2026/.test(await ban()),'cartel grande «ESTÁS CARGANDO: NOVIEMBRE 2026»');
 await p.click('#planilla [data-plmb="1"]'); await p.waitForTimeout(600);
 const q=await p.evaluate(()=>{ const o=document.querySelector('.ask-ov'); return o?o.innerText:''; });
 ok(/NOVIEMBRE 2026/.test(q)&&/DICIEMBRE 2026/.test(q)&&/NO está procesado/.test(q),'▶ pregunta antes de pasar a diciembre y avisa que noviembre no está procesado');
 ok(await mon()==='2026-11','mientras pregunta, sigue en noviembre');
 await p.click('.ask-ov button:not([data-ak=yes])'); await p.waitForTimeout(600);
 ok(await mon()==='2026-11','Cancelar: queda en noviembre');
 await p.click('#planilla [data-plmb="1"]'); await p.waitForTimeout(600); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(900);
 ok(await mon()==='2026-12' && /DICIEMBRE 2026/.test(await ban()) && /NOVIEMBRE 2026 todavía no está procesado/.test(await ban()),'Sí: pasa a diciembre, el cartel lo dice y avisa noviembre pendiente');
 const sel=await p.$('#planilla select[data-plmon]'); if(sel){ await sel.selectOption('2026-10').catch(()=>{}); await p.waitForTimeout(600); ok(!!(await p.$('.ask-ov')) && await mon()==='2026-12','desplegable de mes también pregunta'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(800); ok(await mon()==='2026-10','confirmado: octubre'); }
 const inp=await p.$('#plMon'); if(inp){ await inp.fill('2026-11').catch(()=>{}); await inp.dispatchEvent('change'); await p.waitForTimeout(600); ok(!!(await p.$('.ask-ov')),'calendario de mes también pregunta'); await p.click('.ask-ov button:not([data-ak=yes])').catch(()=>{}); await p.waitForTimeout(600); ok(await mon()==='2026-10','cancelado: sigue en octubre'); }
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t707'); await b.close(); process.exit(fail?1:0); })();
