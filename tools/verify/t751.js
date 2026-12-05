// v1547 · regla del dueño: si estaba «✏️ Editado» y se vuelve a guardar firme, la lista dice «✅ Procesado · ✏️ editado» (verde), no «Editado»
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const id=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={2:{e:'08:00',s:'17:00'},3:{e:'08:00',s:'17:00'}}; E.proc=E.proc||{}; E.proc['2026-11']={t:Date.now()-3600e3, neto:1, mod:2}; window.__pla.save&&window.__pla.save(); window.__pla.open(); return E.id; }); await p.waitForTimeout(2000);
 const st=async()=>{ await p.evaluate(()=>{ if(document.querySelector('#planilla .pl-lst')) return; const b=document.querySelector('[data-plg="lst"]'); if(b) b.click(); }); await p.waitForTimeout(900); return p.evaluate(id=>{ const tr=document.querySelector('#planilla tr[data-plid="'+id+'"] .plk-std'); return tr?tr.textContent.trim():'(sin lista)'; },id); };
 const a=await st(); ok(/Editado/.test(a)&&!/Procesado/.test(a),'antes: dice «'+a+'»');
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1200);
 await p.evaluate(()=>document.querySelector('[data-plseal="save"]').click()); await p.waitForTimeout(1500);
 const pr=await p.evaluate(()=>{ const P=window.__pla.st(); return JSON.stringify(P.emps[3].proc['2026-11']); }); ok(/"modOk":2/.test(pr)&&!/"mod":/.test(pr),'al guardar firme queda procesado y recuerda que fue editado '+pr);
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1200); const c=await st(); ok(/Procesado/.test(c)&&/editado/.test(c),'después: dice «'+c+'»');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t751 FALLA'); process.exit(1); } })();
