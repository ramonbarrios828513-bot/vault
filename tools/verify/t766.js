// v1578 · pedido del dueño: «cargué a mano y no calcula las llegadas tardías» — se descuentan y el resumen dice «Llegó tarde: día 2 (+00:30) · día 3 (+00:15)», con el valor hora real (salario ÷ 30 ÷ 8)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>x.cod==='F016'); E.solo=0; const D={}; for(let d=1;d<=30;d++){ const w=new Date(2026,10,d).getDay(); if(w) D[d]={e:'06:30',s:'15:30'}; } D[2]={e:'07:00',s:'15:30'}; D[3]={e:'06:45',s:'15:30'}; D[4]={e:'06:30',s:'15:00'}; E.days['2026-11']=D; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(3500);
 await p.evaluate(()=>{ const b=[...document.querySelectorAll('#planilla .pl-msum button')].find(x=>/Visualizar/.test(x.textContent)); if(b) b.click(); }); await p.waitForTimeout(600);
 const t=await p.evaluate(()=>document.querySelector('#planilla .pl-msum').innerText);
 ok(/Llegó tarde: día 2 \(\+00:30\) · día 3 \(\+00:15\)/.test(t),'dice qué días llegó tarde y cuánto');
 ok(/Salió antes: día 4 \(−00:30\)/.test(t),'dice qué días salió antes');
 ok(/salario ÷ 30 ÷ 8/.test(t)&&!/sin marcar y sin motivo 01:15/.test(t),'valor hora real y sin «días sin marcar» por las tardanzas');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t766 FALLA'); process.exit(1); } })();
