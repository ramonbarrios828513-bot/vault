// v1772 · 🛰️ Tecnología para dueños: ruta por niveles, lecciones con pregunta obligatoria antes de marcar, práctica al azar, palabras y mapa del negocio por perfil
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:360,height:780}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>window.__tec.open()); await p.waitForTimeout(400); let t=await p.innerText('#tecmod');
 ok(/Nivel 1 · Abrir un local/.test(t)&&/Nivel 4 · Muchos negocios desde cualquier lugar/.test(t)&&/0 de 20/.test(t),'ruta con 4 niveles y 20 lecciones ('+vp.width+')');
 await p.click('#tecmod [data-tec="go:t1"]'); await p.waitForTimeout(300); t=await p.innerText('#tecmod'); ok(/Internet: qué llega a tu local/.test(t)&&/fast\.com/.test(t),'abre la primera lección con pasos y práctica');
 ok(await p.$eval('#tecmod [data-tec="done:t1"]',e=>e.disabled),'no se puede marcar sin contestar bien la pregunta');
 await p.click('#tecmod [data-tec="ans:t1:1"]'); await p.waitForTimeout(200); ok(/❌/.test(await p.innerText('#tecmod')),'respuesta mal: explica la correcta');
 await p.evaluate(()=>{ const a=document.getElementById('tecmod'); a._ans={}; }); await p.click('#tecmod [data-tec="open:t1"]'); await p.click('#tecmod [data-tec="open:t1"]'); await p.click('#tecmod [data-tec="ans:t1:0"]'); await p.waitForTimeout(200); await p.click('#tecmod [data-tec="done:t1"]'); await p.waitForTimeout(200);
 await p.click('#tecmod [data-tec="tab:ruta"]'); t=await p.innerText('#tecmod'); ok(/1 de 20/.test(t),'queda marcada y sube el avance');
 await p.click('#tecmod [data-tec="tab:quiz"]'); await p.click('#tecmod [data-tec^="qa:"]'); await p.waitForTimeout(200); ok(/de 1/.test(await p.innerText('#tecmod')),'práctica al azar cuenta el puntaje');
 await p.click('#tecmod [data-tec="tab:glos"]'); ok(/MikroTik/.test(await p.innerText('#tecmod'))&&/WireGuard/.test(await p.innerText('#tecmod')),'palabras técnicas en simple');
 await p.click('#tecmod [data-tec="tab:mapa"]'); await p.fill('#tecmod [data-tecm="inet"]','KM 7: fibra + 4G'); await p.click('#tecmod [data-tec="msave"]'); await p.waitForTimeout(200); ok(await p.evaluate(()=>{ for (let i=0;i<localStorage.length;i++){ const v=localStorage.getItem(localStorage.key(i))||''; if (v.indexOf('KM 7: fibra + 4G')>=0) return true; } return false; }),'el mapa del negocio se guarda');
 ok(!errs.length,'sin errores '+errs.join(' | ')); await b.close(); }
 console.log(fail?('FALLAS: '+fail):'TODO OK'); process.exit(fail?1:0); })();
