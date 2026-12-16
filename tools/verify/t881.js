// v1749 · Agregar chequera bien → cuadro «✅ Chequera agregada» y aparece en la lista (con doble confirmación real)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__dblOK=false; window.__tes.ui.tab='chqra'; window.__tes.open(); }); await p.waitForTimeout(1200);
 await p.fill('#tesKC','Basa-G'); await p.fill('#tesKI','15651071'); await p.fill('#tesKF','15651120'); await p.fill('#tesKM','220000');
 await p.click('#tesoreria [data-tes="kAdd"]'); await p.waitForTimeout(300);
 await p.click('.dbl-ov [data-dbl="si"]'); await p.waitForTimeout(200); await p.click('.dbl-ov [data-dbl="si"]'); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>document.body.innerText.indexOf('Chequera agregada')>=0),'cuadro «✅ Chequera agregada»');
 ok(await p.evaluate(()=>window.__tes.st().chqras.some(r=>r.ini===15651071 && r.fin===15651120)),'quedó guardada');
 ok(await p.evaluate(()=>document.getElementById('tesoreria').innerText.indexOf('15651071')>=0),'se ve en la lista');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t881':'✅ t881'); await b.close(); process.exit(fail?1:0); })();
