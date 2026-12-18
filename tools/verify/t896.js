// v1767 · 🔎 buscador de RUC con el listado de la DNIT (carga .txt, busca, aviso en 👥 Clientes)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}}); p.removeAllListeners('dialog'); p.on('dialog', d=>d.accept());
 require('fs').writeFileSync('/tmp/ruc_t896.txt', '1234567|PÉREZ GONZÁLEZ, JUAN CARLOS|8|PEGJ700101X|ACTIVO|\n80012345|FARMACIA DE PRUEBA S.A.|1|FAPR|CANCELADO|\n');
 await p.evaluate(()=>window.__ruc.open()); await p.waitForTimeout(400); ok(/Todavía no se cargó/.test(await p.textContent('#rucOv')), 'avisa que falta el listado');
 await p.evaluate(()=>{ document.querySelector('#rucOv details').open=true; });
 await p.setInputFiles('#rucF', '/tmp/ruc_t896.txt'); await p.waitForTimeout(1200); ok(/Paso 1 de 2/.test(await p.textContent('#rucP')), 'pide doble confirmación'); await p.click('#rucP [data-rsi]'); await p.click('#rucP [data-rsi]'); await p.waitForTimeout(2000); ok(/Listo: 2 RUC/.test(await p.textContent('#rucP')), 'carga 2 RUC');
 await p.fill('#rucQ','1234567-8'); await p.click('[data-rgo]'); await p.waitForTimeout(600); let t=await p.textContent('#rucR'); ok(/PÉREZ GONZÁLEZ, JUAN CARLOS/.test(t)&&/1234567-8/.test(t)&&/ACTIVO/.test(t), 'encuentra el RUC: '+t);
 await p.fill('#rucQ','999999'); await p.click('[data-rgo]'); await p.waitForTimeout(600); ok(/No está en el listado/.test(await p.textContent('#rucR')), 'avisa si no está');
 await p.evaluate(()=>document.getElementById('rucOv').remove());
 await p.evaluate(()=>{ window.__vt.open(); }); await p.waitForTimeout(500); await p.click('#ventas [data-vt="cli"]'); await p.waitForTimeout(600);
 ok(await p.$('[data-cruc]')!==null, 'botón 🔎 RUC (DNIT) en 👥 Clientes');
 await p.fill('[data-cq]','80012345'); await p.waitForTimeout(1200); t=await p.textContent('.vt-ruc'); ok(/FARMACIA DE PRUEBA S\.A\./.test(t)&&/CANCELADO/.test(t), 'al escribir el RUC muestra el dato de la DNIT');
 for (const w of [360]) { await p.setViewportSize({width:w,height:780}); await p.evaluate(()=>window.__ruc.open()); await p.waitForTimeout(300); const ov=await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2); ok(ov,'celular '+w+': sin desborde'); }
 ok(errs.length===0,'sin errores de JS '+errs.join(' | ')); await b.close(); process.exit(fail?1:0); })().catch(e=>{ console.log('✘ FALLA '+e.message); process.exit(1); });
