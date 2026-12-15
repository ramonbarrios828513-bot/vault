// v1687 · PRUEBA REAL con el archivo de migración de Vital (18.000+): la notebook importa, sube a la central y el celular baja todo. (antes: v1685 · ☁️ FICHAS EN LA CENTRAL: la NOTEBOOK (A) importó los productos y los sube a la nube; el CELULAR (B) se une, los baja solo al abrir la caja,
// elige «🏪 Vendo desde: KM 8» y ve el stock de esa sucursal. Una ficha nueva del celular sube y la notebook la recibe sin perder nada.
const { chromium } = require('/opt/node-tools/node_modules/playwright');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const URL='http://localhost:'+(process.env.NPORT||8105)+'/work.html', CODE='NISSI-ABCD-EFGH-JKLM-NPQR-STUV';
(async()=>{ const b=await chromium.launch(); const errs=[];
 const mk=async(code,vp)=>{ const ctx=await b.newContext({viewport:vp||{width:1366,height:900}, acceptDownloads:true}); await ctx.route(/fonts\.googleapis|jsdelivr|gstatic|cdnjs/, r=>r.abort()); await ctx.addInitScript((c)=>{ window.__plModeOK=true; window.__dblOK=true; window.__noBarVal=true; try{ localStorage.setItem('wk-face','fam'); if(c && !localStorage.getItem('nube-code')) localStorage.setItem('nube-code',c); }catch(e){} }, code); const p=await ctx.newPage(); p.on('dialog',d=>d.accept()); p.on('pageerror',e=>errs.push(e.message)); return {ctx,p}; };
 const create=async(p,pw)=>{ await p.goto(URL); await p.waitForSelector('#heroPass',{timeout:15000}); await p.waitForTimeout(800); await p.click('#heroPass'); await p.keyboard.type(pw); await p.click('#heroPass2'); await p.keyboard.type(pw); await p.click('text=Crear y entrar'); await p.waitForTimeout(2500); try{ await p.click('text=Ahora no',{timeout:800}); }catch(e){} };
 const clean=p=>p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove()));
 const A=await mk(CODE); await A.ctx.addInitScript(()=>{ try{ localStorage.setItem('nube-role','first'); }catch(e){} }); await create(A.p,'1234'); await A.p.waitForTimeout(3000);
 await A.p.evaluate(()=>{ window.open=()=>null; window.__vt.open(); });
 await A.p.evaluate(async()=>{ const wb=await (await fetch('/mig.json')).json(); window.__fichas.mig(wb); }); await A.p.waitForTimeout(3000);
 const t0=Date.now(); await A.p.evaluate(()=>{ const g=document.querySelector('[data-impgo]'); g&&g.click(); });
 let last=-1, same=0; for(let i=0;i<400;i++){ await A.p.waitForTimeout(2000); const n=await A.p.evaluate(()=>Object.keys(window.__vt.st().arts||{}).length); if(i%10===0) console.log('   importando…',n); if(n===last && n>1000){ if(++same>=6) break; } else same=0; last=n; }
 const nA=await A.p.evaluate(()=>Object.keys(window.__vt.st().arts||{}).length); console.log('   A fichas',nA,'en',Math.round((Date.now()-t0)/1000),'s'); ok(nA>17000,'la notebook importó el archivo de migración ('+nA+' fichas)');
 await A.p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.ss-ov').forEach(o=>o.remove()));
 const t1=Date.now(); const up=await A.p.evaluate(async()=>{ for(let i=0;i<120;i++){ const C=window.__catSync.st(); if(!C.busy && C.t>0 && C.sent>=17000) break; if(!C.busy) await window.__catSync.run('test'); await new Promise(r=>setTimeout(r,1000)); } return window.__catSync.st(); }); console.log('   A:',up.st,up.err,'subida',Math.round((Date.now()-t1)/1000),'s');
 ok(up.sent>=17000 && !up.err,'subió las '+up.sent+' fichas a la central');
 const B=await mk(null,{width:390,height:844}); await create(B.p,'9999');
 await B.p.evaluate(()=>{ window.__nubeSetup(); }); await B.p.waitForTimeout(300); await B.p.evaluate(()=>document.querySelector('[data-nb="join"]').click()); await B.p.waitForTimeout(200);
 await B.p.fill('#nbCode', CODE.toLowerCase()); await B.p.evaluate(()=>document.querySelector('[data-nb="join2"]').click()); await B.p.waitForTimeout(1500); await B.p.click('[data-nb="join3"]'); await B.p.waitForTimeout(9000);
 await B.p.click('#heroPass'); await B.p.keyboard.type('1234'); await B.p.keyboard.press('Enter'); await B.p.waitForTimeout(3500); try{ await B.p.click('text=Ahora no',{timeout:800}); }catch(e){}
 const t2=Date.now(); await B.p.evaluate(()=>{ window.open=()=>null; window.__vt.open(); });
 for(let i=0;i<120;i++){ await B.p.waitForTimeout(1000); const n=await B.p.evaluate(()=>Object.keys(window.__vt.st().arts||{}).length); if(n>=nA) break; }
 const nB=await B.p.evaluate(()=>Object.keys(window.__vt.st().arts||{}).length); console.log('   B bajó',nB,'en',Math.round((Date.now()-t2)/1000),'s');
 ok(nB>=nA,'el celular bajó todas ('+nB+'/'+nA+')');
 await B.p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove())); await B.p.fill('#vtQ','kitadol'); await B.p.waitForTimeout(800);
 const rt=await B.p.evaluate(()=>document.getElementById('vtRes').innerText.replace(/\s+/g,' ').slice(0,160)); console.log('   busca kitadol:',rt); ok(/KITADOL/i.test(rt),'en el celular se encuentra «kitadol»');
 const sz=await (await fetch('http://localhost:8105/__stats')).json().catch(()=>null); console.log('   servidor',JSON.stringify(sz).slice(0,200));
 ok(!errs.length,'sin errores '+errs.slice(0,3).join('|'));
 console.log(fail?'❌ t838':'✅ t838'); await b.close(); process.exit(0); })();
