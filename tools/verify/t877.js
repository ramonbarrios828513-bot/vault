// v1745 · «💾 Agregar chequera»: doble confirmación + aviso claro si el primer N° es mayor que el último
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__dblOK=false; window.__tes.ui.tab='chqra'; window.__tes.open(); }); await p.waitForTimeout(1200);
 const n0 = await p.evaluate(()=>window.__tes.st().chqras.length);
 await p.fill('#tesKC','Basa-G'); await p.fill('#tesKI','156510071'); await p.fill('#tesKF','15651120');
 await p.click('#tesoreria [data-tes="kAdd"]'); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!!document.querySelector('.dbl-ov')),'pide doble confirmación');
 await p.click('.dbl-ov [data-dbl="si"]'); await p.waitForTimeout(200);
 await p.click('.dbl-ov [data-dbl="si"]'); await p.waitForTimeout(600);
 ok(await p.evaluate(()=>document.body.innerText.indexOf('No se guardó la chequera')>=0 && document.body.innerText.indexOf('más grande que el ÚLTIMO')>=0),'avisa claro que el primer número es más grande');
 ok(await p.evaluate(n=>window.__tes.st().chqras.length===n, n0),'no guardó nada');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t877':'✅ t877'); await b.close(); process.exit(fail?1:0); })();
