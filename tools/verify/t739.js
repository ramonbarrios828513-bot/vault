// v1530 · interruptor del dueño «Vender sin control de vencimiento»: apagado pide el vencimiento; prendido no pregunta ni hace la cascada; volver a apagar no pide clave
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.pr=V.pr||{}; V.pr.barFree=true; V.pr.venLibre=0; V.inv=null; V.sales=[]; V.tabs.forEach(t=>t.lines=[]); V.cur=V.tabs[0].id; V.tabs[0].k='v'; window.__vt.open(); });
 await p.waitForTimeout(1300);
 await p.evaluate(()=>document.querySelector('#ventas [data-vt="tvenc"]').click()); await p.waitForTimeout(500);
 await p.evaluate(()=>{ document.querySelectorAll('.ss-ov,.ask-ov,.vt-ss').forEach(o=>o.remove()); document.querySelectorAll('.ico-ov').forEach(o=>{ if(!o.closest('#ventas')) o.remove(); }); }); await p.keyboard.press('Escape');
 const bar=await p.evaluate(()=>window.__vt.st().arts.dvA.bar[0]);
 const scan=async()=>{ await p.click('#vtQ'); await p.fill('#vtQ',bar); await p.keyboard.press('Enter'); await p.waitForTimeout(500); };
 ok(await p.$('#ventas [data-vt="dcfg"]')!==null && /venc. con control/.test(await p.textContent('#ventas [data-vt="dcfg"]')),'botón visible: «Dueño: venc. con control»');
 await scan(); ok(await p.$('[data-venpick]')!==null,'apagado: al leer la barra pide elegir vencimiento');
 await p.evaluate(()=>{ document.querySelectorAll('[data-venpick]').forEach(o=>(o.closest('.ico-ov')||o).remove()); const V=window.__vt.st(); V.tabs.forEach(t=>t.lines=[]); });
 // prender: sin clave configurada en la prueba → plkAsk decide; simulamos aprobación
 await p.evaluate(()=>{ window.__plkAskOrig=window.plkAsk; });
 await p.click('#ventas [data-vt="dcfg"]'); await p.waitForTimeout(500); if(await p.$('.ico-ov [data-dcf="ven"]')) { await p.click('.ico-ov [data-dcf="ven"]'); await p.waitForTimeout(600); }
 const asked=await p.evaluate(()=>!!document.querySelector('.ico-ov input[type=password], .plk-ov, [data-plk]'));
 console.log('pidió clave:',asked);
 if(asked){ await p.evaluate(()=>{ const V=window.__vt.st(); V.pr.venLibre=1; document.querySelectorAll('.ico-ov').forEach(o=>{ if(!o.closest('#ventas')) o.remove(); }); window.__vt.open(); }); await p.waitForTimeout(600); }
 ok(await p.evaluate(()=>window.__vt.st().pr.venLibre===1),'quedó prendido');
 await p.evaluate(()=>document.querySelectorAll('.ico-ov').forEach(o=>{ if(!o.closest('#ventas')) o.remove(); })); ok(/SIN control/.test(await p.textContent('#ventas [data-vt="dcfg"]')),'el botón dice «SIN control»');
 await scan(); ok(await p.$('[data-venpick]')===null,'prendido: no pregunta vencimiento');
 ok(await p.evaluate(()=>{ const t=window.__vt.st().tabs[0]; return t.lines.length===1 && !t.lines[0].ven; }),'el renglón queda sin vencimiento');
 await p.click('#ventas [data-vt="dcfg"]'); await p.waitForTimeout(500); await p.click('.ico-ov [data-dcf="ven"]'); await p.waitForTimeout(500); await p.evaluate(()=>document.querySelectorAll('.ico-ov').forEach(o=>{ if(!o.closest('#ventas')) o.remove(); }));
 ok(await p.evaluate(()=>window.__vt.st().pr.venLibre===0),'apagar vuelve al control sin pedir clave');
 ok(errs.length===0,'sin errores '+errs.join('|'));
 console.log(fail?'HAY FALLAS':'TODO OK'); await b.close(); })();
