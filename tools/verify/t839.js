// v1690 · ☁️ CAJA EN LA CENTRAL: cada máquina sube la copia de su caja (ventas, turnos…), la configuración (promos, cotización) es una sola para todas (al unirse pregunta cuál vale), el stock de la sucursal llega a las otras máquinas de esa sucursal, y una máquina vacía recupera la caja de otra. (base: v1685 · ☁️ FICHAS EN LA CENTRAL: la NOTEBOOK (A) importó los productos y los sube a la nube; el CELULAR (B) se une, los baja solo al abrir la caja,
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
 const sa=await A.p.evaluate(async()=>{ await window.__cjSync.run('test'); return window.__cjSync.st(); }); console.log('   A:',sa.st,sa.err); ok(/✅/.test(sa.st),'la notebook copió su caja en la central');
 const B=await mk(null,{width:390,height:844}); await create(B.p,'9999');
 await B.p.evaluate(()=>{ window.__nubeSetup(); }); await B.p.waitForTimeout(300); await B.p.evaluate(()=>document.querySelector('[data-nb="join"]').click()); await B.p.waitForTimeout(200);
 await B.p.fill('#nbCode', CODE.toLowerCase()); await B.p.evaluate(()=>document.querySelector('[data-nb="join2"]').click()); await B.p.waitForTimeout(1500); await B.p.click('[data-nb="join3"]'); await B.p.waitForTimeout(9000);
 await B.p.click('#heroPass'); await B.p.keyboard.type('1234'); await B.p.keyboard.press('Enter'); await B.p.waitForTimeout(3500); try{ await B.p.click('text=Ahora no',{timeout:800}); }catch(e){}
 await B.p.evaluate(()=>{ window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.obj=V.obj||{}; V.obj.suc='KM 8'; V.stk={}; window.__vt.save(); });
 await B.p.evaluate(async()=>{ while(window.__cjSync.st().busy) await new Promise(r=>setTimeout(r,300)); await window.__cjSync.run('test'); window.__vt.open(); }); await B.p.waitForTimeout(800);
 ok(await B.p.evaluate(()=>!!document.querySelector('#ventas [data-cjask="cen"]')),'el celular pregunta qué configuración vale (no pisa nada solo)');
 ok(await B.p.evaluate(()=>window.__vt.st().rate.BRL!==1444),'antes de elegir, no cambió nada');
 await B.p.evaluate(()=>document.querySelector('#ventas [data-cjask="cen"]').click()); await B.p.waitForTimeout(600);
 const cfg=await B.p.evaluate(()=>{ const V=window.__vt.st(); return {brl:V.rate.BRL, promo:(V.pr.promos||[]).some(p=>/NAVIDAD/.test(p.n))}; }); ok(cfg.brl===1444 && cfg.promo,'eligió «la de la central»: tiene la cotización y la promo de la notebook '+JSON.stringify(cfg));
 const stB=await B.p.evaluate(()=>{ const C=window.__cjSync.st(); return C.stkRem && C.stkRem.stk; }); ok(stB && stB.x1===12,'el celular (KM 8) recibió el stock de KM 8 de la notebook '+JSON.stringify(stB));
 // cambio de cotización en el celular → llega a la notebook
 await B.p.evaluate(async()=>{ const V=window.__vt.st(); V.rate.BRL=1500; window.__vt.save(); while(window.__cjSync.st().busy) await new Promise(r=>setTimeout(r,300)); await window.__cjSync.run('test'); });
 await A.p.evaluate(async()=>{ while(window.__cjSync.st().busy) await new Promise(r=>setTimeout(r,300)); await window.__cjSync.run('test'); });
 ok(await A.p.evaluate(()=>window.__vt.st().rate.BRL===1500),'la cotización cambiada en el celular llegó a la notebook');
 ok(await A.p.evaluate(()=>window.__vt.st().sales.length===1),'la notebook conserva sus ventas (no se mezclan con las del celular)');
 // panel y recuperar
 await B.p.evaluate(()=>window.__cjSync.panel()); await B.p.waitForTimeout(2500);
 const pt=await B.p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov')].pop(); return o?o.innerText:''; }); ok(/2 máquinas/.test(pt) && /55\.000/.test(pt),'«☁️ Cajas en la central» muestra las 2 máquinas y las ventas de hoy: '+pt.replace(/\s+/g,' ').slice(0,140));
 await B.p.evaluate(()=>{ const b=document.querySelector('.ico-ov [data-cjrec]'); b&&b.click(); }); await B.p.waitForTimeout(400);
 for(let k=0;k<2;k++){ await B.p.evaluate(()=>{ const y=[...document.querySelectorAll('.ask-ov button')].find(b=>/^(Sí|Si|Aceptar|OK)/i.test(b.textContent.trim())||b.dataset.ak==='yes'); y&&y.click(); }); await B.p.waitForTimeout(800); }
 await B.p.waitForTimeout(1500);
 ok(await B.p.evaluate(()=>window.__vt.st().sales.some(x=>x.total===55000)),'«🛟 Recuperar aquí» trajo la caja de la notebook al celular');
 ok(!errs.length,'sin errores '+errs.slice(0,3).join('|'));
 console.log(fail?'❌ t839':'✅ t839'); await b.close(); process.exit(0); })();
