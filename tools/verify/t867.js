// v1728 · Caja abierta: el bloque «⚙️ Modo» va a lo ancho, en una fila (no queda un hueco vacío a la derecha)
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.vendAct='Ana'; window.__vt.open(); });
 await p.waitForTimeout(900); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut').forEach(o=>o.remove()));
 const r=await p.evaluate(()=>{ const m=document.querySelector('#ventas .vt-cmodo'), g=m&&m.closest('.vt-cajag'); if(!m) return null; const a=m.getBoundingClientRect(), c=g.getBoundingClientRect(), bs=[...m.children].filter(x=>x.tagName!=='I').map(x=>Math.round(x.getBoundingClientRect().top)); return {w:a.width/c.width, rows:new Set(bs).size, n:bs.length}; });
 ok(r&&r.w>0.95,'el bloque Modo ocupa todo el ancho '+JSON.stringify(r));
 if (vp.width>800) ok(r&&r.rows===1,'en notebook sus botones van en una sola fila');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t867':'✅ t867'); })();
