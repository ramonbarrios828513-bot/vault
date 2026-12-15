// v1685 · ☁️ FICHAS EN LA CENTRAL: la NOTEBOOK (A) importó los productos y los sube a la nube; el CELULAR (B) se une, los baja solo al abrir la caja,
// elige «🏪 Vendo desde: KM 8» y ve el stock de esa sucursal. Una ficha nueva del celular sube y la notebook la recibe sin perder nada.
const { chromium } = require('/opt/node-tools/node_modules/playwright');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const URL='http://localhost:'+(process.env.NPORT||8105)+'/work.html', CODE='NISSI-ABCD-EFGH-JKLM-NPQR-STUV';
(async()=>{ const b=await chromium.launch(); const errs=[];
 const mk=async(code,vp)=>{ const ctx=await b.newContext({viewport:vp||{width:1366,height:900}, acceptDownloads:true}); await ctx.route(/fonts\.googleapis|jsdelivr|gstatic|cdnjs/, r=>r.abort()); await ctx.addInitScript((c)=>{ window.__plModeOK=true; window.__dblOK=true; window.__noBarVal=true; try{ localStorage.setItem('wk-face','fam'); if(c && !localStorage.getItem('nube-code')) localStorage.setItem('nube-code',c); }catch(e){} }, code); const p=await ctx.newPage(); p.on('dialog',d=>d.accept()); p.on('pageerror',e=>errs.push(e.message)); return {ctx,p}; };
 const create=async(p,pw)=>{ await p.goto(URL); await p.waitForSelector('#heroPass',{timeout:15000}); await p.waitForTimeout(800); await p.click('#heroPass'); await p.keyboard.type(pw); await p.click('#heroPass2'); await p.keyboard.type(pw); await p.click('text=Crear y entrar'); await p.waitForTimeout(2500); try{ await p.click('text=Ahora no',{timeout:800}); }catch(e){} };
 const clean=p=>p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove()));
 // A = NOTEBOOK: crea la nube e «importa» 300 productos en la caja + stock por sucursal en compras
 const A=await mk(CODE); await A.ctx.addInitScript(()=>{ try{ localStorage.setItem('nube-role','first'); }catch(e){} }); await create(A.p,'1234'); await A.p.waitForTimeout(3000);
 await A.p.evaluate(()=>{ window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); for(let i=0;i<300;i++){ const id='vi'+i; V.arts[id]={id,cod:String(10000+i),n:'PRODUCTO VITAL '+i,pvp:10000+i*100,costo:5000,u:1,grp:'General',bar:['78400000'+String(10000+i)]}; V.pres[id]=[{id:'caja',t:'caja',n:'Caja',bar:'78400000'+String(10000+i),pvp:10000+i*100,q:1}]; } window.__vt.save(); });
 await A.p.evaluate(async()=>{ await window.__ar.load(); const A=window.__ar.st(); A.stk={t:Date.now(),m:{vi7:50},s:{vi7:{'KM 8':12,'KM 7':38}}}; });
 const up=await A.p.evaluate(async()=>{ for(let i=0;i<40;i++){ const C=window.__catSync.st(); if(!C.busy && C.sent>=300) break; if(!C.busy) await window.__catSync.run('test'); await new Promise(r=>setTimeout(r,500)); } return window.__catSync.st(); }); console.log('   A:',up.st,up.err);
 ok(up.sent>=300 && !up.err,'la notebook subió sus fichas a la central ('+up.sent+')');
 // B = CELULAR: se une a la nube con el código
 const B=await mk(null,{width:390,height:844}); await create(B.p,'9999');
 await B.p.evaluate(()=>{ window.__nubeSetup(); }); await B.p.waitForTimeout(300); await B.p.evaluate(()=>document.querySelector('[data-nb="join"]').click()); await B.p.waitForTimeout(200);
 await B.p.fill('#nbCode', CODE.toLowerCase()); await B.p.evaluate(()=>document.querySelector('[data-nb="join2"]').click()); await B.p.waitForTimeout(1500); await B.p.click('[data-nb="join3"]'); await B.p.waitForTimeout(9000);
 await B.p.click('#heroPass'); await B.p.keyboard.type('1234'); await B.p.keyboard.press('Enter'); await B.p.waitForTimeout(3500); try{ await B.p.click('text=Ahora no',{timeout:800}); }catch(e){}
 ok(await B.p.evaluate(()=>Object.keys(window.__vt.st().arts||{}).filter(k=>/^vi/.test(k)).length===0),'el celular arranca sin las fichas');
 await B.p.evaluate(()=>{ window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.pr=V.pr||{}; V.pr.barFree=true; });
 for(let i=0;i<30;i++){ await B.p.waitForTimeout(1000); const n=await B.p.evaluate(()=>Object.keys(window.__vt.st().arts||{}).filter(k=>/^vi/.test(k)).length); if(n>=300) break; }
 const nB=await B.p.evaluate(()=>Object.keys(window.__vt.st().arts||{}).filter(k=>/^vi/.test(k)).length); ok(nB===300,'al abrir la caja, el celular bajó las 300 fichas de la central ('+nB+')');
 await clean(B.p);
 ok(await B.p.evaluate(()=>!!document.querySelector('#vtSucBar [data-vsuc]')),'la caja muestra «🏪 Vendo desde»');
 const opts=await B.p.evaluate(()=>[...document.querySelectorAll('#vtSucBar [data-vsuc] option')].map(o=>o.value)); ok(opts.includes('KM 8') && opts.includes('KM 7 Central'),'las sucursales salen del stock importado: '+opts.join(','));
 await B.p.evaluate(()=>{ const A=window.__ar.st(); A.stk={t:Date.now(),m:{vi7:50},s:{vi7:{'KM 8':12,'KM 7 Central':38}}}; }); /* el stock por sucursal llega por COMPRAS (ya probado aparte) */
 await B.p.selectOption('#vtSucBar [data-vsuc]','KM 8'); await B.p.waitForTimeout(600); await clean(B.p);
 await B.p.fill('#vtQ','7840000010007'); await B.p.waitForTimeout(600);
 const rt=await B.p.evaluate(()=>document.getElementById('vtRes').innerText); ok(/KM 8: 12 UN/.test(rt),'vendiendo desde KM 8 ve el stock de KM 8 (12): '+rt.replace(/\s+/g,' ').slice(0,160));
 await B.p.fill('#vtQ','7840000010007'); await B.p.press('#vtQ','Enter'); await B.p.waitForTimeout(700); await clean(B.p);
 ok(await B.p.evaluate(()=>{ const V=window.__vt.st(); return V.tabs.find(x=>x.id===V.cur).lines.length===1; }),'por código de barras carga el producto de la central en la venta');
 // ficha nueva en el celular → sube → la notebook la recibe y conserva las suyas
 await B.p.evaluate(()=>{ const V=window.__vt.st(); V.arts.cel1={id:'cel1',n:'OMEGA DEL CELULAR',pvp:20000,costo:10000,u:1,grp:'General',bar:['7908793301171']}; V.pres.cel1=[{id:'caja',t:'caja',n:'Caja',bar:'7908793301171',pvp:20000,q:1}]; window.__vt.save(); });
 await B.p.evaluate(async()=>{ while(window.__catSync.st().busy) await new Promise(r=>setTimeout(r,300)); await window.__catSync.run('test'); }); 
 await A.p.evaluate(async()=>{ while(window.__catSync.st().busy) await new Promise(r=>setTimeout(r,300)); await window.__catSync.run('test'); });
 const a2=await A.p.evaluate(()=>{ const V=window.__vt.st(); return {cel:!!V.arts.cel1, vi:Object.keys(V.arts).filter(k=>/^vi/.test(k)).length}; });
 ok(a2.cel && a2.vi===300,'la notebook recibió la ficha del celular y conserva sus 300');
 ok(!errs.length,'sin errores '+errs.slice(0,3).join('|'));
 console.log(fail?'❌ t836':'✅ t836'); await b.close(); process.exit(0); })();
