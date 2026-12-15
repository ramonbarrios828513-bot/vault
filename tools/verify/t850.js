// v1703 · 🔗 stock compartido: las ventas de cada aparato de la sucursal se restan en todos; anuladas y 🧪 de prueba no; un ingreso no pierde lo vendido
// (base t839) v1690 · ☁️ CAJA EN LA CENTRAL: cada máquina sube la copia de su caja (ventas, turnos…), la configuración (promos, cotización) es una sola para todas (al unirse pregunta cuál vale), el stock de la sucursal llega a las otras máquinas de esa sucursal, y una máquina vacía recupera la caja de otra. (base: v1685 · ☁️ FICHAS EN LA CENTRAL: la NOTEBOOK (A) importó los productos y los sube a la nube; el CELULAR (B) se une, los baja solo al abrir la caja,
// elige «🏪 Vendo desde: KM 8» y ve el stock de esa sucursal. Una ficha nueva del celular sube y la notebook la recibe sin perder nada.
const { chromium } = require('/opt/node-tools/node_modules/playwright');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const URL='http://localhost:'+(process.env.NPORT||8105)+'/work.html', CODE='NISSI-ABCD-EFGH-JKLM-NPQR-STUV';
(async()=>{ const b=await chromium.launch(); const errs=[];
 const mk=async(code,vp)=>{ const ctx=await b.newContext({viewport:vp||{width:1366,height:900}, acceptDownloads:true}); await ctx.route(/fonts\.googleapis|jsdelivr|gstatic|cdnjs/, r=>r.abort()); await ctx.addInitScript((c)=>{ window.__plModeOK=true; window.__dblOK=true; window.__noBarVal=true; try{ localStorage.setItem('wk-face','fam'); if(c && !localStorage.getItem('nube-code')) localStorage.setItem('nube-code',c); }catch(e){} }, code); const p=await ctx.newPage(); p.on('dialog',d=>d.accept()); p.on('pageerror',e=>errs.push(e.message)); return {ctx,p}; };
 const create=async(p,pw)=>{ await p.goto(URL); await p.waitForSelector('#heroPass',{timeout:15000}); await p.waitForTimeout(800); await p.click('#heroPass'); await p.keyboard.type(pw); await p.click('#heroPass2'); await p.keyboard.type(pw); await p.click('text=Crear y entrar'); await p.waitForTimeout(2500); try{ await p.click('text=Ahora no',{timeout:800}); }catch(e){} };
 const clean=p=>p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove()));
 const A=await mk(CODE); await A.ctx.addInitScript(()=>{ try{ localStorage.setItem('nube-role','first'); }catch(e){} }); await create(A.p,'1234'); await A.p.waitForTimeout(3000);
 await A.p.evaluate(()=>{ window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.obj=V.obj||{}; V.obj.suc='KM 8'; V.rate.BRL=1444; V.pr.promos=(V.pr.promos||[]).concat([{n:'PROMO NAVIDAD PRUEBA',pct:10}]); V.stk={x1:12,x2:5}; V.sales.push({t:Date.now(),tab:'Venta 1',total:55000,suc:'KM 8',vend:'Papá',pays:[{fp:'ef',m:55000}]}); window.__vt.save(); });
 const B=await mk(null,{width:390,height:844}); await create(B.p,'9999');
 await B.p.evaluate(()=>{ window.__nubeSetup(); }); await B.p.waitForTimeout(300); await B.p.evaluate(()=>document.querySelector('[data-nb="join"]').click()); await B.p.waitForTimeout(200);
 await B.p.fill('#nbCode', CODE.toLowerCase()); await B.p.evaluate(()=>document.querySelector('[data-nb="join2"]').click()); await B.p.waitForTimeout(1500); await B.p.click('[data-nb="join3"]'); await B.p.waitForTimeout(9000);
 await B.p.click('#heroPass'); await B.p.keyboard.type('1234'); await B.p.keyboard.press('Enter'); await B.p.waitForTimeout(3500); try{ await B.p.click('text=Ahora no',{timeout:800}); }catch(e){}

 const run=async P=>P.evaluate(async()=>{ while(window.__cjSync.st().busy) await new Promise(r=>setTimeout(r,300)); window.__cjSync.st().vendT=0; await window.__cjSync.run('test'); });
 const st=(P,id,hold)=>P.evaluate(([id,hold])=>{ const V=window.__vt.st(); return window.__cjStock({id}, hold?+V.stk[id]:null); },[id,hold]);
 const sell=(P,id,q,anul)=>P.evaluate(([id,q,anul])=>{ const V=window.__vt.st(); V.sales.push({t:Date.now(),tab:'Venta',total:1000*q,suc:'KM 8',vend:'Papá',lines:[{aid:id,q:q,uq:1,n:id}],pays:[{fp:'ef',m:1000*q}],anul:anul?1:undefined}); if(!anul) V.sold[id]=(+V.sold[id]||0)+q; window.__vt.save(); },[id,q,anul]);
 await run(A.p); ok(true,'A sincronizó');
 await B.p.evaluate(()=>{ window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.obj=V.obj||{}; V.obj.suc='KM 8'; V.stk={}; window.__vt.save(); });
 await run(B.p); try{ await B.p.evaluate(()=>{ const b=document.querySelector('#ventas [data-cjask="cen"]'); b&&b.click(); }); }catch(e){} await run(B.p);
 ok(await st(B.p,'x1')===12,'celular ve 12 de x1 (stock de la notebook)');
 await sell(B.p,'x1',3); await run(B.p); ok(await st(B.p,'x1')===9,'celular vende 3 → ve 9');
 await run(A.p); ok(await st(A.p,'x1',1)===9,'la notebook resta la venta del celular → 9');
 await sell(A.p,'x1',2); await run(A.p); ok(await st(A.p,'x1',1)===7,'notebook vende 2 → 7');
 await run(B.p); ok(await st(B.p,'x1')===7,'el celular también ve 7');
 await sell(B.p,'x2',1,true); await run(B.p); await run(A.p); ok(await st(A.p,'x2',1)===5,'una venta anulada no resta');
 await B.p.evaluate(()=>{ localStorage.setItem('cj-test',String(Date.now()-10)); }); await sell(B.p,'x1',4); await run(B.p); await run(A.p);
 ok(await st(A.p,'x1',1)===7,'venta de un aparato 🧪 de pruebas no resta en la notebook');
 ok(await B.p.evaluate(()=>window.__vt.st().sales.slice(-1)[0].prueba===1),'la venta quedó marcada PRUEBA');
 await B.p.evaluate(()=>localStorage.setItem('cj-test','')); await sell(B.p,'x1',1); await run(B.p); await run(A.p);
 ok(await st(A.p,'x1',1)===6,'apagado el 🧪, la venta nueva sí resta (6) y la de prueba sigue sin contar');
 await A.p.evaluate(()=>{ const V=window.__vt.st(); V.stk.x1=50; window.__vt.save(); }); await run(A.p); await run(B.p);
 const sb=await st(B.p,'x1'); ok(sb===50-2-4,'ingreso en la notebook: base nueva (50) sin perder lo vendido por los otros → '+sb);
 await B.p.evaluate(()=>window.__cjSync.panel()); await B.p.waitForTimeout(2500);
 ok(/Stock compartido de KM 8/.test(await B.p.evaluate(()=>document.body.innerText)),'el panel ☁️ explica el stock compartido y el interruptor 🧪');
 ok(/VENDEDOR EXTERNO/.test(await B.p.evaluate(()=>document.body.innerText)),'el celular figura como 📱 VENDEDOR EXTERNO');
 ok(!errs.length,'sin errores '+errs.join('|').slice(0,300));
 console.log(fail?'❌ t850':'✅ t850'); await b.close(); })();
