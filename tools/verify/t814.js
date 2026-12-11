// v1657: 🎁 Solicitud a proveedores: calcula lo comprado por cheques, arma el escrito, guarda por proveedor, WhatsApp y correo
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(()=>{ const T=window.__tes.st(); T.chq=[{id:'c1',prov:'PROVEEDOR X',monto:10000000,em:'2024-05-10',st:'pag'},{id:'c2',prov:'PROVEEDOR X',monto:5000000,em:'2025-03-01',st:'pag'},{id:'c3',prov:'PROVEEDOR X',monto:2500000,em:'2026-02-01',st:'pend'},{id:'c4',prov:'OTRO SA',monto:999,em:'2026-02-01'}]; window.__opened=[]; window.open=(u)=>{window.__opened.push(u); return null;}; window.__tes.ui.tab='sol'; window.__tes.open(); });
 await p.waitForTimeout(800); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 chk(!!(await p.$('#tesoreria [data-solf="prov"]')),'abre la pestaña');
 await p.fill('#tesoreria [data-solf="prov"]','PROVEEDOR X'); await p.dispatchEvent('#tesoreria [data-solf="prov"]','change'); await p.waitForTimeout(300);
 await p.fill('#tesoreria [data-solf="desde"]','2024'); await p.dispatchEvent('#tesoreria [data-solf="desde"]','change'); await p.waitForTimeout(300);
 await p.click('#tesoreria [data-sol="calc"]'); await p.waitForTimeout(400);
 let t=await p.evaluate(()=>document.querySelector('#tesoreria [data-solf="txt"]').value); chk(/PROVEEDOR X/.test(t)&&/17\.500\.000/.test(t)&&/2024: ₲ 10\.000\.000/.test(t)&&/aguinaldos/.test(t),'texto armado '+t.slice(0,400));
 await p.fill('#tesoreria [data-solf="pide"]','3000000'); await p.dispatchEvent('#tesoreria [data-solf="pide"]','change'); await p.waitForTimeout(300);
 t=await p.evaluate(()=>document.querySelector('#tesoreria [data-solf="txt"]').value); chk(/de ₲ 3\.000\.000/.test(t),'pedido en el texto');
 await p.click('#tesoreria [data-sol="save"]'); await p.waitForTimeout(300);
 chk(await p.evaluate(()=>window.__tes.st().cfg.sol.list.length===1),'guardado');
 await p.fill('#tesoreria [data-solf="tel"]','0981 123456'); await p.dispatchEvent('#tesoreria [data-solf="tel"]','change'); await p.waitForTimeout(300);
 await p.click('#tesoreria [data-sol="wa"]'); await p.waitForTimeout(300);
 const u=await p.evaluate(()=>window.__opened[0]||''); chk(/^https:\/\/wa\.me\/595981123456\?text=/.test(u)&&/PROVEEDOR%20X/.test(u),'WhatsApp '+u.slice(0,80));
 chk(await p.evaluate(()=>window.__tes.st().cfg.sol.list[0].est==='wa'),'estado enviado WA');
 await p.click('#tesoreria [data-sol="new"]'); await p.waitForTimeout(300); chk(await p.evaluate(()=>document.querySelector('#tesoreria [data-solf="prov"]').value==='') ,'nuevo vacío');
 await p.click('#tesoreria [data-sol="open"]'); await p.waitForTimeout(300); chk(await p.evaluate(()=>document.querySelector('#tesoreria [data-solf="prov"]').value==='PROVEEDOR X'),'abre guardado');
 // v1660: ✉️ correo con elección (Gmail / Outlook / programa / copiar)
 await p.fill('#tesoreria [data-solf="mail"]','compras@ejemplo.com'); await p.dispatchEvent('#tesoreria [data-solf="mail"]','change'); await p.waitForTimeout(300);
 await p.evaluate(()=>window.__opened=[]); await p.click('#tesoreria [data-sol="mail"]'); await p.waitForTimeout(300);
 chk(!!(await p.$('.sol-mail [data-solm="gm"]')),'aparece la elección de correo');
 await p.click('.sol-mail [data-solm="gm"]'); await p.waitForTimeout(300);
 const g=await p.evaluate(()=>window.__opened[0]||''); chk(/^https:\/\/mail\.google\.com\/mail\/\?view=cm&fs=1&to=compras%40ejemplo\.com&su=/.test(g)&&/PROVEEDOR%20X/.test(g),'Gmail con el escrito '+g.slice(0,90));
 chk(!(await p.$('.sol-mail')),'se cierra la elección'); chk(await p.evaluate(()=>window.__tes.st().cfg.sol.list[0].est==='mail'),'estado enviado correo');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
