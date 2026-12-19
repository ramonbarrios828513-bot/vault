// v1770 · 🏆 ranking de diferencias por persona, ubicación y motivo (con el historial de inventarios cerrados)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:360,height:780}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.inv=null; window.__vt.open(); });
 await p.waitForTimeout(1200); await p.evaluate(()=>document.querySelector('#ventas [data-vt="tvenc"]').click()); await p.waitForTimeout(500);
 await p.evaluate(()=>{ document.querySelectorAll('.ss-ov,.ask-ov,.vt-ss').forEach(o=>o.remove()); document.querySelectorAll('.ico-ov').forEach(o=>{ if(!o.closest('#ventas')) o.remove(); }); });
 const cu=await p.evaluate(()=>{ const V=window.__vt.st(); V.arts.dvA.costo=10000; V.arts.dvA.u=1; const n=Date.now(); V.invH=[{id:'z1',t0:n-3600e3,tCerr:n,by:'Ana',desc:'General',res:{n:2,f:1,s:0,rows:[{id:'dvA',d:-2,ubi:'Góndola 1'},{id:'dvB',d:0,ubi:'Depósito'}]},it:{dvA:{h:[{t:n,q:5,by:'Ana',fase:'cont'},{t:n,q:3,by:'Beto',fase:'comp'}],mots:[{mot:'Error de tipeo en el conteo (se cargó mal)'}]},dvB:{h:[{t:n,q:4,by:'Beto',fase:'cont'}]}}}]; window.__vt.open(); return 1; });
 await p.waitForTimeout(600); await p.evaluate(()=>{ const x=document.createElement('button'); x.dataset.invopen='1'; document.body.appendChild(x); x.click(); x.remove(); }); await p.waitForTimeout(900);
 ok(!!(await p.$('[data-iv="rank"]')),'el botón 🏆 Ranking aparece con los inventarios cerrados');
 await p.evaluate(()=>document.querySelector('[data-iv="rank"]').click()); await p.waitForTimeout(500);
 const t=await p.evaluate(()=>document.querySelector('[data-ivrank]').innerText.replace(/\s+/g,' ')); console.log('  ',t.slice(0,500));
 ok(/Ana 1 1 \(100 %\) 1 -?10\.000/.test(t)||/Ana 1 1 \(100 %\) 1 −?10\.000/.test(t),'Ana: contó 1, con diferencia, 1 error de conteo, faltante 10.000 (la mitad)');
 ok(/Beto 2 1 \(50 %\) 0/.test(t),'Beto: contó 2, 1 con diferencia, sin errores');
 ok(/Góndola 1 1 1 \(100 %\)/.test(t) && /Error de tipeo/.test(t),'por ubicación y por motivo');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'sin desborde en '+vp.width);
 ok(errs.length===0,'sin errores JS '+errs.join(' | ')); await b.close(); }
 process.exit(fail?1:0); })().catch(e=>{ console.log('✘ FALLA',e.message); process.exit(1); });
