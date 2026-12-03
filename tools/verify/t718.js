// v1492 · botón «🔍 Ver cómo se contó cada día» abre la tabla del mes sin errores
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[2]; E.solo=true; E.days=E.days||{}; E.days['2026-11']={'1':{trab:1,e:'15:00',s:'23:00'},'25':{mot:'psg'},'10':{trab:1}}; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelector('#planilla [data-pldiag]').click()); await p.waitForTimeout(800);
 const t=await p.evaluate(()=>{ const o=document.querySelector('.pl-diag'); return o?o.innerText:''; });
 ok(/Cómo se contó cada día/.test(t)&&/mot=psg/.test(t)&&/trab=1/.test(t),'abre la tabla con lo cargado en cada día');
 await p.screenshot({path:'/tmp/claude-0/diag.png'});
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t718'); await b.close(); process.exit(fail?1:0); })();
