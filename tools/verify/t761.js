// v1559 · pedido del dueño: en «📊 Cómo fueron los días» los sábados y domingos se ven en ROJO, también los que no trabajó (con el motivo: no vino, libre…), en el orden de los días
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[0]; E.solo=0; P.cur.emp=E.id; P.cur.mon='2026-11'; const D={}; for (let d=2; d<=13; d++){ const w=new Date(2026,10,d).getDay(); if (w>=1&&w<=5) D[d]={e:E.sch[w].e,s:E.sch[w].s}; } D[7]={mot:'falta'}; D[14]={e:E.sch[6].e,s:E.sch[6].s}; E.days['2026-11']=D; window.__pla.open(); }); await p.waitForTimeout(2800);
 await p.evaluate(()=>{ const d=document.querySelector('#planilla .tl-box'); if(d) d.open=true; }); await p.waitForTimeout(300);
 const r=await p.evaluate(()=>{ const rows=[...document.querySelectorAll('#planilla .tl-box .tl-row')]; const g=d=>rows.find(x=>x.dataset.tld===String(d)); const bg=el=>el?getComputedStyle(el).backgroundImage:''; return { orden:rows.map(x=>x.dataset.tld).join(','), s7:g(7)&&g(7).textContent, red7:/239, 68, 68|220, 38, 38/.test(bg(g(7))), red14:/220, 38, 38/.test(bg(g(14))), d8:g(8)&&g(8).textContent, lun:g(9)?/220, 38, 38/.test(bg(g(9))):null }; });
 ok(/No vino a trabajar/.test(r.s7||''),'el sábado 7 que no vino aparece con su motivo: '+r.s7);
 ok(r.red7&&r.red14,'los sábados (trabajado y no trabajado) se ven en rojo');
 ok(!!r.d8,'el domingo 8 aparece: '+r.d8); ok(r.lun===false,'el lunes 9 no es rojo');
 const o=r.orden.split(',').map(Number); ok(o.every((v,i)=>!i||v>o[i-1]),'los días van en orden: '+r.orden);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t761 FALLA'); process.exit(1); } })();
