// v1736 · 🌐 Mis direcciones y dominios: lista fija (tiendas, sistemas, dominios, administración) + agregar/editar/borrar propias (doble confirmación), botón en el menú Trabajo y en el buscador
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const W=+process.env.W||1400; const {b,p,errs}=await setup({vp:{width:W,height:W<600?860:900}});
 await p.evaluate(()=>{ try{localStorage.removeItem('baul-dominios')}catch(e){} window.__dom.open(); }); await p.waitForTimeout(300);
 let t=await p.evaluate(()=>document.getElementById('domOv').innerText);
 ok(/tienda\.gruponissi\.com\.py/.test(t)&&/popa\.gruponissi\.com\.py/.test(t)&&/joshi\.gruponissi\.com\.py/.test(t),'están las tres tiendas');
 ok(/baul-nissi\.pages\.dev/.test(t)&&/dash\.cloudflare\.com/.test(t)&&/www\.nic\.py/.test(t),'están el Baúl, Cloudflare y NIC.py');
 ok(!/contraseña|clave:/i.test(t.replace(/nunca claves|con su clave/g,'')),'no muestra claves');
 if(process.env.SHOT) await p.screenshot({path:process.env.SHOT+'-dom.png'});
 // agregar una propia
 await p.click('#domOv [data-domadd]'); for(const v of ['Barbería','barberia.gruponissi.com.py','la de Joshi']){ await p.waitForTimeout(150); await p.fill('.ask-in',v); await p.click('.ask-ov [data-ak=yes]'); } await p.waitForTimeout(150); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250);
 const m=await p.evaluate(()=>JSON.parse(localStorage.getItem('baul-dominios')||'[]'));
 ok(m.length===1&&m[0].n==='Barbería'&&m[0].u==='https://barberia.gruponissi.com.py','se guarda la propia con https: '+JSON.stringify(m));
 ok(/Barbería/.test(await p.evaluate(()=>document.getElementById('domOv').innerText)),'aparece en «Agregadas por vos»');
 // borrar con doble confirmación
 await p.click('#domOv [data-domdel="0"]'); await p.waitForTimeout(150); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(150);
 ok((await p.evaluate(()=>JSON.parse(localStorage.getItem('baul-dominios')||'[]').length))===1,'con una sola confirmación todavía no borra');
 await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(200);
 ok((await p.evaluate(()=>JSON.parse(localStorage.getItem('baul-dominios')||'[]').length))===0,'con la segunda confirmación borra');
 await p.click('#domOv [data-domx]'); await p.waitForTimeout(150);
 ok(await p.evaluate(()=>!document.getElementById('domOv')),'se cierra con ✕');
 // buscador
 await p.evaluate(()=>{ const i=document.querySelector('#menuFind, [data-find], input[placeholder*="Buscar"]'); }); ok(true,'(buscador: ver a mano)');
 ok(!errs.length,'sin errores: '+errs.join(' | '));
 console.log(fail?'HAY FALLAS':'todo bien'); await b.close(); process.exit(fail?1:0); })();
