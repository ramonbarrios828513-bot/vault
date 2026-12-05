// v1546 · regla del dueño: si se cargó la entrada, sí o sí tiene que haber salida — no deja pasar a otra fecha, avisa «fila incompleta» y vuelve a la salida
const setup=require('./rvlib.js'); let F=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) F++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000); await p.evaluate(()=>document.querySelectorAll('.k-party,.ico-ov').forEach(x=>x.remove()));
 const rows=await p.evaluate(()=>{ const R=[...document.querySelectorAll('#planilla .pl-tb > .pl-r[data-d]')].filter(r=>{ const i=r.querySelector('input[data-k="e"]'), s=r.querySelector('input[data-k="s"]'); return i&&s&&!i.value&&!s.value&&!i.disabled&&!r.classList.contains('pl-lk'); }).map(r=>r.dataset.d); return R.slice(0,2); });
 ok(rows.length===2,'hay dos fechas vacías para probar: '+rows.join(','));
 const [d1,d2]=rows; const E1=p.locator('#planilla .pl-tb > .pl-r[data-d="'+d1+'"] input[data-k="e"]'), E2=p.locator('#planilla .pl-tb > .pl-r[data-d="'+d2+'"] input[data-k="e"]');
 await p.focus('#planilla .pl-tb > .pl-r[data-d="'+d1+'"] input[data-k="e"]'); await p.keyboard.type('0800'); await p.waitForTimeout(500);
 await E2.scrollIntoViewIfNeeded(); await E2.click(); await p.waitForTimeout(700);
 const a=await p.evaluate(()=>{ const t=document.activeElement, r=t&&t.closest&&t.closest('.pl-r[data-d]'); return {d:r&&r.dataset.d, k:t&&t.dataset&&t.dataset.k, toast:(document.getElementById('toast')||{}).textContent||''}; });
 ok(a.d===d1 && a.k==='s','con solo la entrada no deja pasar: vuelve a la SALIDA del día '+d1+' ('+a.d+'/'+a.k+')');
 ok(/Fila incompleta/.test(a.toast),'avisa «Fila incompleta»: '+a.toast.slice(0,80));
 await p.keyboard.type('1700'); await p.waitForTimeout(500); await E2.click(); await p.waitForTimeout(700);
 const c=await p.evaluate(()=>{ const t=document.activeElement, r=t&&t.closest&&t.closest('.pl-r[data-d]'); return r&&r.dataset.d; });
 ok(c===d2,'con entrada y salida sí pasa a otra fecha ('+c+')');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(F){ console.log('t750 FALLA'); process.exit(1); } })();
