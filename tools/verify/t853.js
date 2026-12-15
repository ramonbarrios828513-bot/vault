// v1705 · ⚖️ Ajustar billetes de la caja durante el turno (registró 4 de ₲ 50.000, eran 2 de ₲ 100.000): sin motivo no ajusta; con motivo ajusta el stock y queda en 🔎 Análisis de ajustes
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.movs=[]; V.vendAct='Ana'; V.stock={GS:{50000:4,1000:5},BRL:{},USD:{}}; V.sales=[]; window.__vt.open(); }); await p.waitForTimeout(400);
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 ok(await p.evaluate(()=>/Inicio del turno: ver lo cargado/.test(document.querySelector('#ventas [data-vt="inifix"]').textContent)),'el botón del inicio dice «ver lo cargado / corregir»');
 await p.click('#ventas [data-vt="baj"]'); await p.waitForTimeout(400);
 await p.fill('.vt-cnt [data-vn="GS:50000"]','0'); await p.dispatchEvent('.vt-cnt [data-vn="GS:50000"]','change'); await p.fill('.vt-cnt [data-vn="GS:100000"]','2'); await p.dispatchEvent('.vt-cnt [data-vn="GS:100000"]','change'); await p.waitForTimeout(200); await p.click('.vt-cnt [data-vc="ok"]'); await p.waitForTimeout(500);
 const tit=await p.evaluate(()=>[...document.querySelectorAll('.ico-ov')].pop().innerText); ok(/Cambio de billetes \(misma plata\)/.test(tit),'reconoce que es un cambio de billetes (misma plata)');
 await p.click('[data-in="ok"]'); await p.waitForTimeout(300); ok(await p.evaluate(()=>+(window.__vt.st().stock.GS[50000]||0))===4,'sin motivo no ajusta nada');
 await p.selectOption('[data-in="mot"]',{index:1}); await p.fill('[data-in="obs"]','cargó 4 de 50 mil pero eran 2 de 100 mil'); await p.click('[data-in="ok"]'); await p.waitForTimeout(500);
 for(let k=0;k<4;k++){ const done=await p.evaluate(()=>{ const ov=[...document.querySelectorAll('.ico-ov,.ask-ov')].pop(); if(!ov) return true; const b=ov.querySelector('[data-pk="ok"],[data-po="ok"],[data-ak="yes"],.ico-ok:not([data-x])'); if(b){ b.click(); return false; } return true; }); await p.waitForTimeout(400); if(done) break; }
 const r=await p.evaluate(()=>{ const V=window.__vt.st(); return {c50:+(V.stock.GS[50000]||0), c100:+(V.stock.GS[100000]||0), m:V.movs.filter(x=>x.k==='baj').length}; }); ok(r.c50===0&&r.c100===2&&r.m===1,'el stock queda 2 de ₲ 100.000 y el ajuste registrado '+JSON.stringify(r));
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove())); await p.click('#ventas [data-vt="anaj"]'); await p.waitForTimeout(400);
 ok(/Billetes de la caja ajustados/.test(await p.evaluate(()=>[...document.querySelectorAll('.ico-ov')].pop().innerText)),'aparece en 🔎 Análisis de ajustes con quién y motivo');
 ok(!errs.length,'sin errores '+errs.join('|')); console.log(bad?'❌ t853':'✅ t853'); await b.close(); })();
