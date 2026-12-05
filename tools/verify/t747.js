// v1540 · Lista de todos: columna Estado y fila verde/roja fuerte
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1200);
 const id=await p.evaluate(()=>{const P=window.__pla.st(); P.cur.mon='2026-11'; const E=P.emps[2]; E.proc=E.proc||{}; E.proc['2026-11']={t:Date.now(),neto:1}; P.cur.lst=true; window.__pla.save&&window.__pla.save(); window.__pla.open(); return E.id;}); await p.waitForTimeout(2000);
 const r=await p.evaluate((id)=>({th:document.querySelectorAll('.pl-lst thead th.plk-sth').length, ok:(document.querySelector('.pl-lst tr[data-plid="'+id+'"] .plk-std')||{}).textContent, nf:document.querySelectorAll('.pl-lst td.plk-sn').length, dup:Math.max(...[...document.querySelectorAll('.pl-lst tbody tr')].map(t=>t.querySelectorAll('.plk-std').length)), cols:[...document.querySelectorAll('.pl-lst tbody tr')].every(t=>t.cells.length===9)}),id);
 ok(r.th===1,'hay una columna Estado'); ok(/Procesado/.test(r.ok||''),'el procesado dice: '+r.ok); ok(r.nf>0,'los que faltan dicen ⛔ Falta ('+r.nf+')'); ok(r.dup===1&&r.cols,'una sola celda por fila');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(fail?'HAY FALLAS':'TODO OK'); await b.close(); process.exit(fail?1:0); })();
