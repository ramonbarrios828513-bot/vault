// v1684 · 🧩 COMPRAS por bloques (NGLAY=1) · ₲ montos con punto de miles al escribir · 🧮 PVP + costo → % de descuento solo · ☁️ la caja trae el catálogo y stock de COMPRAS
process.env.NGLAY='1'; const setup=require('./rvlib.js');
(async()=>{ let fail=0; const {b,p,errs}=await setup({vp:{width:390,height:844},ctx:{hasTouch:true,isMobile:true}}); const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
 await p.evaluate(()=>window.__ar.open()); await p.waitForTimeout(800); await p.click('#articulos [data-ar="demo1"]'); await p.waitForTimeout(1500);
 await p.click('#articulos .cp-b.o'); await p.waitForTimeout(300); await p.fill('#plQ','distrimed'); await p.press('#plQ','Enter'); await p.waitForTimeout(1500);
 const B=await p.evaluate(()=>[...document.querySelectorAll('#articulos .ng-blk')].map(d=>d.dataset.ngblk+(d.open?'*':'')));
 ok(B.join(',').replace(/\*/g,'')==='datos,neg,add,ver','bloques en orden: 1 Datos · 2 Negociación · 3 Agregar · 4 Ver y filtrar ('+B.join(',')+')');
 ok(await p.evaluate(()=>{ const n=document.querySelector('#articulos .ng-blk[data-ngblk="neg"]'); return !n.open && !!n.querySelector('.ng-hneg'); }),'la negociación está guardada (cerrada) en su bloque');
 ok(await p.evaluate(()=>!!document.querySelector('#articulos .ng-lay>.ng-steps') && !!document.querySelector('#articulos .ng-lay>.tes-kp')),'pasos y totales quedan arriba a la vista');
 ok(await p.evaluate(()=>!!document.querySelector('#articulos .ng-lay>.ng-tfq input[data-ngf]') && !!document.querySelector('#articulos .ng-lay [data-ngrowid], #articulos .ng-lay .ng-mob, #articulos .ng-lay .ng-tw')),'el buscador y los productos siempre a la vista');
 const sum=await p.$('#articulos .ng-blk[data-ngblk="ver"]>summary'); await sum.tap(); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>document.querySelector('#articulos .ng-blk[data-ngblk="ver"]').open),'tocar «4 · Ver y filtrar» lo abre');
 const fl=await p.$('#articulos [data-ng="view"][data-v="flt"]'); await fl.tap(); await p.waitForTimeout(1200);
 ok(await p.evaluate(()=>document.querySelectorAll('#articulos [data-ngfrow]').length>0),'el botón de vista adentro del bloque funciona (Fila simple)');
 ok(await p.evaluate(()=>document.querySelector('#articulos .ng-blk[data-ngblk="ver"]').open),'el bloque recuerda que quedó abierto después de redibujar');
 const H=await p.evaluate(()=>{ const t=[...document.querySelectorAll('#articulos .tes-bar.ar-mnu>*')]; return t.length>=4 && Math.abs(t[0].getBoundingClientRect().top-t[1].getBoundingClientRect().top)<4; }); ok(H,'menú de COMPRAS en dos columnas en el celu');
 await p.evaluate(()=>document.querySelector('#articulos button[data-nglay="off"]').click()); await p.waitForTimeout(900);
 ok(await p.evaluate(()=>!document.querySelector('#articulos .ng-blk') && !!document.querySelector('#articulos button[data-nglay="on"]')),'«🧩 Vista clásica» vuelve a todo abierto, con botón para volver a bloques');
 await p.evaluate(()=>document.querySelector('#articulos button[data-nglay="on"]').click()); await p.waitForTimeout(900);
 ok(await p.evaluate(()=>document.querySelectorAll('#articulos .ng-blk').length===4),'«🧩 Ordenar por bloques» vuelve a los bloques');
 // ☁️ la caja ve el catálogo de compras con su stock
 await p.evaluate(()=>{ const A=window.__ar.st(); A.items.zz9={id:'zz9',n:'OMEGA NUBE PRUEBA',pvp:20000,u:1,bar:['7908793301171']}; A.stk=A.stk||{m:{},s:{}}; A.stk.m=A.stk.m||{}; A.stk.s=A.stk.s||{}; A.stk.m.zz9=30; A.stk.s.zz9={'KM 8':12,'KM 7':18}; window.__vt.open(); const V=window.__vt.st(); V.obj=V.obj||{}; V.obj.suc='KM 8'; V.pr=V.pr||{}; V.pr.barFree=true; });
 await p.waitForTimeout(900); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove()));
 await p.fill('#vtQ','omega nube'); await p.waitForTimeout(500);
 const rt=await p.evaluate(()=>document.getElementById('vtRes').innerText); ok(/OMEGA NUBE PRUEBA/.test(rt) && /KM 8: 12 UN/.test(rt),'la caja muestra el producto de la nube con el stock de SU sucursal (KM 8 = 12): '+rt.replace(/\s+/g,' ').slice(0,120));
 // ₲ y % en la ficha
 await p.fill('#vtQ','7799999999998'); await p.waitForTimeout(400); await p.evaluate(()=>document.querySelector('#vtRes [data-vt="newart"]').click()); await p.waitForTimeout(900);
 const pv=await p.$('.ico-ov [data-ar="pvp"]'), co=await p.$('.ico-ov [data-ar="costo"]');
 ok(!!pv && !!co,'abre la ficha nueva');
 await pv.click(); await p.keyboard.type('20000'); await co.click(); await p.keyboard.type('10000'); await p.waitForTimeout(300);
 const v=await p.evaluate(()=>({pv:document.querySelector('.ico-ov [data-ar="pvp"]').value, co:document.querySelector('.ico-ov [data-ar="costo"]').value, d:document.querySelector('.ico-ov [data-ar="dprov"]').value, h:(document.querySelector('.ico-ov .ar-dsch')||{}).innerText||''}));
 ok(v.pv==='20.000' && v.co==='10.000','al escribir sale con punto de miles: '+v.pv+' / '+v.co);
 ok(v.d==='50','el descuento del proveedor se calcula solo: '+v.d+' %');
 ok(/Descuento directo: 50/.test(v.h),'muestra «🧮 Descuento directo: 50 %»');
 await p.evaluate(()=>{ const d=document.querySelector('.ico-ov [data-ar="dprov"]'); d.value='40'; d.dispatchEvent(new Event('input',{bubbles:true})); }); await p.waitForTimeout(200);
 ok(await p.evaluate(()=>document.querySelector('.ico-ov [data-ar="costo"]').value==='10.000'),'lo escrito a mano manda: cambiar el % no pisa el costo que escribiste');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t835':'✅ t835'); await b.close(); })();
