// v1455 · barra leída por la cámara en el inventario: abre el conteo sin teclado; barra que no existe → aviso claro
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:412,height:880}});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.pr=V.pr||{}; V.pr.barFree=true; V.pr.invCopy=true; V.inv=null; V.invH=[]; window.__inv.demo(); window.__vtAut=(w,d,cb)=>cb('E (encargado)'); });
 await p.waitForTimeout(900); await p.evaluate(()=>window.__inv.open()); await p.waitForTimeout(300); await p.click('#invOv [data-iv="abrir"]'); await p.waitForTimeout(300);
 const bar=await p.evaluate(()=>window.__vt.st().arts.dvC.bar[0]);
 await p.evaluate((bar)=>{ window.__barCam=(cb)=>setTimeout(()=>cb(bar),50); },bar);
 await p.click('#invOv [data-bcam]'); await p.waitForTimeout(700);
 ok(!!(await p.$('[data-invc]')),'la barra leída por la cámara abre el cuadro para contar');
 ok(await p.evaluate(()=>document.activeElement.id!=='invQ'),'no deja el campo de barra con foco (no abre el teclado)');
 await p.click('[data-invc] [data-x]'); await p.waitForTimeout(300);
 await p.evaluate(()=>{ window.__barCam=(cb)=>setTimeout(()=>cb('7891222713525'),50); });
 await p.click('#invOv [data-bcam]'); await p.waitForTimeout(700);
 const t=await p.evaluate(()=>document.body.innerText); ok(/7891222713525<?\/?b?>? no está cargada|no está cargada en ningún producto/.test(t),'barra que no existe: aviso claro de que no está cargada');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
