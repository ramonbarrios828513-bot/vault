// v1464 · cada cierre: 1) detalle → «Sí, cerrar…» 2) «¿Estás seguro?» 3) clave. Enter no confirma; el foco arranca en Cancelar
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ delete window.__invOneStep; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.pr=V.pr||{}; V.pr.barFree=true; V.pr.invCopy=true; V.inv=null; V.invH=[]; window.__inv.demo(); window.__aut=0; window.__vtAut=(w,d,cb)=>{ window.__aut++; cb('Encargada (encargado)'); }; });
 await p.waitForTimeout(900); await p.evaluate(()=>window.__inv.open()); await p.waitForTimeout(300); await p.click('#invOv [data-iv="abrir"]'); await p.waitForTimeout(400);
 const a0=await p.evaluate(()=>window.__aut);
 await p.click('#invOv [data-iv="fin1"]'); await p.waitForTimeout(300);
 let t=await p.innerText('[data-cf=yes]'); ok(/Sí, cerrar el conteo/.test(t),'paso 1: el botón dice «Sí, cerrar el conteo» (no un «Sí» suelto)');
 ok(await p.evaluate(()=>document.activeElement&&document.activeElement.dataset.cf==='no'),'el foco arranca en «Cancelar»');
 await p.keyboard.press('Enter'); await p.waitForTimeout(200); ok(!!(await p.$('[data-cf=yes]'))&&await p.evaluate(()=>window.__inv.st().fase)==='cont','Enter (o el lector) NO confirma el cierre');
 await p.click('[data-cf=yes]'); await p.waitForTimeout(250); t=await p.evaluate(()=>document.body.innerText); ok(/¿Estás seguro\?/.test(t)&&/clave de autorización/.test(t),'paso 2: «¿Estás seguro?» y avisa que después se pide la clave');
 await p.click('[data-cf=no]'); await p.waitForTimeout(250); ok(await p.evaluate(()=>window.__inv.st().fase)==='cont'&&!(await p.$('[data-cf]')),'«No, volver» no cierra nada');
 await p.click('#invOv [data-iv="fin1"]'); await p.waitForTimeout(250); await p.click('[data-cf=yes]'); await p.waitForTimeout(250); await p.click('[data-cf=yes]'); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>window.__aut)>a0,'paso 3: pide la clave de autorización'); ok(await p.evaluate(()=>window.__inv.st().fase)==='noenc','con los tres pasos se cierra el conteo');
 for (let k=0;k<30;k++){ const nb=await p.$('#invOv [data-ivnf]'); if(!nb) break; await nb.click(); await p.waitForSelector('.ask-ov .ask-in'); await p.fill('.ask-ov .ask-in','buscado en depósito'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(300); }
 await p.click('#invOv [data-iv="fin2"]'); await p.waitForTimeout(300); ok(/Sí, cerrar no encontrados/.test(await p.innerText('[data-cf=yes]')),'cerrar NO ENCONTRADOS también pide los tres pasos');
 await p.click('[data-cf=yes]'); await p.waitForTimeout(250); await p.click('[data-cf=yes]'); await p.waitForTimeout(400); ok(await p.evaluate(()=>window.__inv.st().fase)==='comp','pasa al comparativo');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
