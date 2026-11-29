// v1359 · 🛡️ «No borrar: traer todo de nuevo» vuelve a poner en el aparato lo que le faltaba, y el aviso de borrar NO vuelve a salir al seguir trabajando
const { chromium } = require('/opt/node-tools/node_modules/playwright');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const URL='http://localhost:'+(process.env.NPORT||8105)+'/work.html', CODE='NISSI-ABCD-EFGH-JKLM-NPQR-STUV';
(async()=>{ const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:1366,height:900}}); await ctx.route(/fonts\.googleapis|jsdelivr|gstatic|cdnjs/, r=>r.abort()); await ctx.addInitScript((c)=>{ window.__plModeOK=true; window.__dblOK=true; try{ localStorage.setItem('wk-face','fam'); localStorage.setItem('nube-role','first'); if(!localStorage.getItem('nube-code')) localStorage.setItem('nube-code',c); }catch(e){} }, CODE); const p=await ctx.newPage(); p.on('dialog',d=>d.accept()); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL); await p.waitForSelector('#heroPass',{timeout:15000}); await p.waitForTimeout(800); await p.click('#heroPass'); await p.keyboard.type('1234'); await p.click('#heroPass2'); await p.keyboard.type('1234'); await p.click('text=Crear y entrar'); await p.waitForTimeout(2500); try{ await p.click('text=Ahora no',{timeout:800}); }catch(e){}
 await p.evaluate(()=>{ window.__pla.open(); }); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps=P.emps||[]; for(let i=0;i<6;i++) P.emps.push({id:'eZ'+i,n:'FUNC '+i,days:{},con:{}}); window.__svIntent&&window.__svIntent(); window.__pla.save(); });
 await p.evaluate(()=>{ window.__tes.open(); }); await p.waitForTimeout(6000); await p.click('[data-sv="seed"]'); await p.waitForTimeout(300); await p.click('.ask-ov [data-ak="yes"]'); await p.waitForTimeout(300); await p.click('.ask-ov [data-ak="yes"]'); await p.waitForTimeout(5000);
 const sync=async()=>{ await p.evaluate(()=>{ try{ window.__svIntent&&window.__svIntent(); window.__sv.push(); }catch(e){} }); await p.waitForTimeout(3500); };
 await sync(); await sync();
 const n0=await p.evaluate(()=>window.__pla.st().emps.filter(e=>/^eZ/.test(e.id)).length); ok(n0===6,'6 funcionarios cargados y subidos');
 // el aparato «pierde» 6 funcionarios (como cuando bajó la central incompleta) y alguien toca algo
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps=P.emps.filter(e=>!/^eZ/.test(e.id)); window.__svIntent&&window.__svIntent(); window.__pla.save(); }); await sync();
 const dbg=await p.evaluate(()=>{ const S=window.__sv&&window.__sv.st&&window.__sv.st(); if(!S) return 'nosv'; return {on:S.on, known:Object.keys(S.known||{}).length, kz:Object.keys(S.known||{}).filter(k=>/eZ/.test(k)||/eZ/.test(JSON.stringify(S.known[k].m||''))).length, q:Object.keys(S.q||{}).length, qdel:Object.values(S.q||{}).filter(x=>x.del).length, err:S.err, mode:S.mode}; }); console.log('dbg',JSON.stringify(dbg));
 const sh=await p.isVisible('#svDel'); ok(sh,'sale el escudo: este aparato quiere BORRAR datos de la central');
 if(sh){ await p.click('#svDel [data-sd="no"]'); await p.waitForTimeout(4000); }
 const n1=await p.evaluate(()=>window.__pla.st().emps.filter(e=>/^eZ/.test(e.id)).length); ok(n1===6,'«No borrar»: los 6 funcionarios vuelven a este aparato ('+n1+')');
 await sync(); await sync(); ok(!(await p.isVisible('#svDel')),'al seguir trabajando el aviso NO vuelve a salir');
 await p.evaluate(()=>{ const S=window.__sv.st(); const k0=Object.values(S.known)[0]; for(let i=0;i<5;i++) S.known['fakevac'+i]={t:k0.t,s:'[]',m:{p:['tes','vacia'+i],k:'V'}}; }); await sync(); const vq=await p.evaluate(()=>Object.keys(window.__sv.st().q).filter(k=>/fakevac/.test(k)).length); ok(vq===0 && !(await p.isVisible('#svDel')),'v1361: listas vacías que este aparato no tiene NO se borran ni hacen saltar el aviso');
 await p.evaluate(()=>{ const S=window.__sv.st(); const k0=Object.values(S.known)[0]; for(let i=0;i<7;i++){ S.known['oldvac'+i]={t:k0.t,s:'[]',m:{p:['tes','vieja'+i],k:'V'}}; S.q['oldvac'+i]={base:k0.t,bs:'[]',m:{p:['tes','vieja'+i],k:'V'},del:1,s:null,at:Date.now()-60000}; } }); await sync(); await p.waitForTimeout(1500); const oq=await p.evaluate(()=>Object.keys(window.__sv.st().q).filter(k=>/oldvac/.test(k)).length); ok(oq===0 && !(await p.isVisible('#svDel')),'v1362: pedidos VIEJOS de borrar listas vacías (7 en la fila) se descartan solos, sin escudo ('+oq+')');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log('fallas '+fail); await b.close(); process.exit(fail?1:0); })();
