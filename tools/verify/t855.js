// v1710 · 🖥️ Verificador de precios para clientes: pantalla de espera con promos y cotización; al pasar la barra muestra mejor precio ⭐, todas las formas de pago (registrado y sin datos), promo de banco y aviso de registrarse; búsqueda por nombre; salir pide doble toque; se abre con #verificador
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ for (const vp of [{width:1300,height:900},{width:390,height:800}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.arts=V.arts||{}; V.arts.vfz1={id:'vfz1',n:'KITADOL 500 MG X 20',lab:'LAB PRUEBA',u:1,bar:['7790001112223'],pvp:100000,costo:35000,iva:'10'}; V.pr.bancos=['Itaú']; V.pr.promos=(V.pr.promos||[]).filter(q=>!q.vfT); V.pr.promos.push({vfT:1,on:true,fp:'tc',bk:'Itaú',pct:30,dias:[new Date().getDay()],todos:false,nom:'Jueves Itaú'}); V.rate=V.rate||{}; V.rate.USD=7300; window.__vt.save(); document.querySelectorAll('.big-ov').forEach(o=>o.hidden=true); });
 await p.evaluate(()=>window.__vf.open()); await p.waitForTimeout(500);
 const idle=await p.evaluate(()=>document.getElementById('vfOv').innerText); ok(/Pasá tu producto aquí/.test(idle)&&/hasta −30/.test(idle)&&/Itaú/.test(idle),vp.width+': en espera muestra «Pasá tu producto aquí» y la promo de hoy');
 ok(/7\.300/.test(idle),vp.width+': muestra la cotización');
 await p.fill('#vfQ','7790001112223'); await p.press('#vfQ','Enter'); await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{ const o=document.getElementById('vfOv'); return {t:o.innerText, rows:o.querySelectorAll('.vf-tb tr').length, best:(o.querySelector('.vf-best b')||{}).textContent, bk:o.querySelectorAll('.vf-bk').length}; });
 ok(/KITADOL/.test(r.t),vp.width+': muestra el producto'); ok(r.best==='₲ 70.000',vp.width+': mejor precio ⭐ con la promo Itaú '+r.best);
 ok(r.rows>=6&&/Efectivo/.test(r.t)&&/Débito/.test(r.t)&&/Crédito/.test(r.t),vp.width+': tabla con todas las formas de pago ('+(r.rows-1)+')');
 ok(/Sin registrarte/.test(r.t)&&/Registrate gratis/.test(r.t),vp.width+': registrado y sin datos + aviso de registrarse');
 ok(r.bk>=1&&/Promos de banco hoy/.test(r.t),vp.width+': promo de banco del día');
 ok(!/35\.000|costo|depósito/i.test(r.t),vp.width+': nunca muestra costo ni depósito');
 const sw=await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1); ok(sw,vp.width+': sin desborde horizontal');
 await p.fill('#vfQ','kitadol'); await p.press('#vfQ','Enter'); await p.waitForTimeout(300); await p.evaluate(()=>{ const li=[...document.querySelectorAll('.vf-li')].find(x=>/KITADOL 500 MG X 20/.test(x.innerText)); if(li) li.click(); }); await p.waitForTimeout(200); ok(await p.evaluate(()=>/KITADOL/.test((document.querySelector('.vf-nm')||{}).innerText||'')),vp.width+': busca por nombre (lista para tocar si hay varios)');
 await p.fill('#vfQ',''); await p.type('#vfQ','kitad',{delay:40}); await p.waitForTimeout(500); ok(await p.evaluate(()=>[...document.querySelectorAll('.vf-li')].some(x=>/KITADOL 500 MG X 20/.test(x.innerText))),vp.width+': búsqueda manual al instante, sin Enter'); await p.fill('#vfQ','');
 await p.fill('#vfQ','0000000000'); await p.press('#vfQ','Enter'); await p.waitForTimeout(300); ok(/No encontramos/.test(await p.evaluate(()=>document.getElementById('vfOv').innerText)),vp.width+': código que no existe → mensaje amable');
 await p.evaluate(()=>{ window.__barCam=function(cb){ setTimeout(()=>cb('7790001112223'),50); }; }); await p.click('[data-vfcam]'); await p.waitForTimeout(400); ok(/KITADOL/.test(await p.evaluate(()=>(document.querySelector('.vf-nm')||{}).innerText||'')),vp.width+': 📷 Escanear con la cámara muestra el precio');
 await p.evaluate(()=>{ navigator.mediaDevices.getUserMedia=()=>Promise.reject(Object.assign(new Error('x'),{name:'NotAllowedError'})); });
 await p.click('[data-vfcm]'); await p.waitForTimeout(300); const cm=await p.evaluate(()=>({ls:localStorage.getItem('vf-cam'),cv:!!document.querySelector('.vf-cv'),t:(document.querySelector('.vf-cv')||{}).innerText||'',b:document.querySelector('[data-vfcm]').textContent})); ok(cm.ls==='user'&&cm.cv&&/frontal/.test(cm.b),vp.width+': 📷 cámara fija frontal se prende y queda guardada en el aparato'); ok(/permiso/.test(cm.t),vp.width+': sin permiso avisa claro');
 await p.click('[data-vfcm]'); await p.click('[data-vfcm]'); await p.waitForTimeout(200); ok(await p.evaluate(()=>!localStorage.getItem('vf-cam')&&!document.querySelector('.vf-cv')),vp.width+': se apaga');
 await p.click('[data-vfx]'); await p.waitForTimeout(200); ok(await p.evaluate(()=>!!document.getElementById('vfOv')),vp.width+': el primer toque en ✕ no sale');
 await p.click('[data-vfx]'); await p.waitForTimeout(200); ok(await p.evaluate(()=>!document.getElementById('vfOv')),vp.width+': el segundo toque sale');
 if (vp.width>1000) { await p.goto('about:blank'); await p.goto('http://localhost:'+(process.env.PORT||8099)+'/work.html#verificador'); await p.waitForTimeout(2500); ok(await p.evaluate(()=>!!document.getElementById('vfOv')),'con #verificador se abre solo'); await p.screenshot({path:'/tmp/claude-0/vf_d.png'}); }
 else { await p.evaluate(()=>window.__vf.open()); await p.fill('#vfQ','7790001112223'); await p.press('#vfQ','Enter'); await p.waitForTimeout(400); await p.screenshot({path:'/tmp/claude-0/vf_m.png'}); }
 ok(!errs.length,vp.width+': sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t855':'✅ t855'); })();
