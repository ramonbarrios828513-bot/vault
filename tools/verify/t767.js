// v1579 · pedido del dueño: amonestación escrita por llegadas tardías, armada con los días y minutos reales, guardada en la ficha y que sale en hoja aparte con su recibo (Código del Trabajo art. 65 c, art. 81 r; no es multa: art. 47 k, 63 a)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>x.cod==='F018'); E.solo=0; delete E.amon; const D={}; for(let d=1;d<=30;d++){ const w=new Date(2026,10,d).getDay(); if(w) D[d]={e:'06:30',s:'15:30'}; } D[9]={e:'06:40',s:'15:30'}; D[10]={e:'06:44',s:'15:30'}; E.days['2026-11']=D; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(3500);
 const bx=await p.evaluate(()=>{ const b=document.querySelector('#planilla .pl-amonbox'); return b?b.innerText:''; });
 ok(/Llegó tarde 2 día/.test(bx)&&/00:24/.test(bx),'aparece el aviso: '+bx.replace(/\n/g,' '));
 await p.evaluate(()=>document.querySelector('#planilla [data-plamon="ver"]').click()); await p.waitForTimeout(700);
 const ac=await p.evaluate(()=>document.querySelector('.amon-acta').innerText);
 ok(/ACTA DE AMONESTACIÓN ESCRITA/.test(ac)&&/06:40/.test(ac)&&/06:44/.test(ac)&&/art\. 81 inc\. r\)/.test(ac)&&/no constituye una multa/.test(ac),'el acta trae los días, horas y el fundamento legal');
 await p.screenshot({path:'/tmp/claude-0/vid3/amon.png'});
 await p.evaluate(()=>[...document.querySelectorAll('[data-am="save"]')].pop().click()); await p.waitForTimeout(1200);
 const sv=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>x.cod==='F018'); return JSON.stringify(E.amon&&E.amon['2026-11']); });
 ok(/"imp":true/.test(sv)&&/"d":9/.test(sv),'queda guardada en su ficha');
 const rec=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>x.cod==='F018'); return window.__pla.rec([E],'2026-11',{}); });
 ok(/page-break-before:always/.test(rec)&&/ACTA DE AMONESTACIÓN ESCRITA/.test(rec),'sale en hoja aparte junto con el recibo');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t767 FALLA'); process.exit(1); } })();
