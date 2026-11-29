// v1363 · 🟢 con la caja ABIERTA se ve «Inicio de turno» (arriba y en el bloque de la venta) y deja corregir el conteo inicial: el stock de vuelto se ajusta
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=false; V.sales=[]; V.movs=[]; V.vendAct='Ana'; window.__vt.open(); }); await p.waitForTimeout(300);
 await p.click('#ventas [data-vt="ini"]'); await p.waitForTimeout(300); await p.fill('.vt-cnt [data-vn="GS:1000"]','10'); await p.dispatchEvent('.vt-cnt [data-vn="GS:1000"]','change'); await p.waitForTimeout(200); await p.click('.vt-cnt [data-vc="ok"]'); await p.waitForTimeout(500);
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 const n=await p.evaluate(()=>document.querySelectorAll('#ventas [data-vt="inifix"]').length); ok(n>=2,'caja abierta: se ve «🟢 Inicio de turno» arriba y en el bloque de la venta ('+n+')');
 await p.click('#ventas [data-vt="inifix"] >> nth=0'); await p.waitForTimeout(400); const v=await p.inputValue('.vt-cnt [data-vn="GS:1000"]'); ok(v==='10','muestra los billetes con que se abrió (10 de ₲ 1.000): '+v);
 await p.fill('.vt-cnt [data-vn="GS:1000"]','12'); await p.dispatchEvent('.vt-cnt [data-vn="GS:1000"]','change'); await p.waitForTimeout(200); await p.click('.vt-cnt [data-vc="ok"]'); await p.waitForTimeout(400);
 await p.click('.ask-ov [data-ak="yes"]'); await p.waitForTimeout(300); const r0=await p.evaluate(()=>+window.__vt.st().stock.GS[1000]); ok(r0===10,'sin motivo NO se corrige ('+r0+')');
 await p.click('#ventas [data-vt="inifix"] >> nth=0'); await p.waitForTimeout(400); await p.fill('.vt-cnt [data-vn="GS:1000"]','12'); await p.dispatchEvent('.vt-cnt [data-vn="GS:1000"]','change'); await p.waitForTimeout(200); await p.click('.vt-cnt [data-vc="ok"]'); await p.waitForTimeout(400);
 await p.fill('.ask-ov .ask-in','me equivoqué al contar'); await p.click('.ask-ov [data-ak="yes"]'); await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{ const V=window.__vt.st(); return { st:+V.stock.GS[1000], fix:V.movs.filter(m=>m.k==='inifix').length, ini:+V.movs.find(m=>m.k==='ini').b.GS[1000], q:(V.movs.find(m=>m.k==='inifix')||{}).quien, mo:(V.movs.find(m=>m.k==='inifix')||{}).mot }; }); ok(r.st===12&&r.fix===1&&r.ini===12&&r.q==='Ana'&&r.mo==='me equivoqué al contar','corregir a 12 con motivo: el stock sube a 12 y queda anotado quién (Ana) y el motivo '+JSON.stringify(r));
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
