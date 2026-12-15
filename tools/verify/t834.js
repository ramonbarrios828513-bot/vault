// v1683 · 👥 CAJA INTELIGENTE: al escribir C.I., RUC o NOMBRE avisa al instante si el cliente YA ESTÁ (✅ Enter para cargarlo) o NO ESTÁ (❌ ⚡ Registrarlo ahora);
// ☁️ los clientes de la CENTRAL (cargados en otra sucursal) aparecen en todas; los de este aparato suben a la central. Producto inexistente / sin stock: aviso claro.
const setup=require('./rvlib.js');
(async()=>{ let fail=0; for (const vp of [{width:390,height:844},{width:1366,height:900}]) { const {b,p,errs}=await setup({vp}); const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+vp.width+' '+m); if(!c) fail++; };
 await p.evaluate(()=>{ const M=window.__ccM={'vtcli/cli2':{L:[{id:'cx1',n:'FARMA CENTRAL SA',ruc:'4164002-0'}]}}; const sn=r=>({exists:()=>r.path in M,data:()=>JSON.parse(JSON.stringify(M[r.path]))}); window.__ccTest={fb:{db:null,F:{doc:(db,a,sid,c,name)=>({path:sid+'/'+name}),getDoc:async r=>sn(r),runTransaction:async(db,cb)=>{ let pend=null; await cb({get:async r=>sn(r),set:(r,d)=>{pend=[r.path,d];}}); if(pend) M[pend[0]]=JSON.parse(JSON.stringify(pend[1])); }}}};
  window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.pr=V.pr||{}; V.pr.barFree=true; V.clients=(V.clients||[]).filter(c=>!/FARMA CENTRAL|JUANA LOCAL/.test(c.n)); V.clients.push({id:'cl9',n:'JUANA LOCAL PEREZ',ci:'5551234',ruc:'',tel:'0981',cat:'cd'}); const id='pz2'; V.arts[id]={id,n:'IBUPROFENO SIN STOCK 400',pvp:9000,costo:4000,u:1,grp:'General',bar:['7840000000999']}; V.pres[id]=[{id:'caja',t:'caja',n:'Caja',bar:'7840000000999',pvp:9000,q:1}]; V.stk[id]=0; V.sold[id]=0; V.tabs.forEach(t=>{t.lines=[]; delete t.cid;}); V.cur=V.tabs.find(x=>x.k==='v').id; window.__vt.open(); });
 await p.waitForTimeout(800); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove()));
 // PRODUCTO: sin stock y no cargado
 await p.fill('#vtQ','ibuprofeno sin stock'); await p.waitForTimeout(500);
 ok(/SIN STOCK/.test(await p.evaluate(()=>document.getElementById('vtRes').innerText)),'producto con stock 0 muestra «⛔ SIN STOCK»');
 await p.fill('#vtQ','7799999999999'); await p.waitForTimeout(400);
 ok(/NO ESTÁ CARGADO[\s\S]*barra 7799999999999/.test(await p.evaluate(()=>document.getElementById('vtRes').innerText)),'barra que no existe: «❌ NO ESTÁ CARGADO en la base de datos»');
 await p.press('#vtQ','Enter'); await p.waitForTimeout(300); await p.fill('#vtQ','');
 // CLIENTE
 const openCli=async()=>{ await p.evaluate(()=>document.querySelectorAll('.ico-ov').forEach(o=>o.remove())); await p.evaluate(()=>{ const x=document.querySelector('#ventas [data-vt="pickcli"]'); x.click(); }); await p.waitForTimeout(700); };
 const typ=async v=>{ await p.fill('.ico-ov [data-cq]',v); await p.waitForTimeout(500); return p.evaluate(()=>(document.querySelector('.ico-ov .vt-cst')||{}).innerText||''); };
 await openCli();
 let t=await typ('4164002'); ok(/YA ESTÁ CARGADO[\s\S]*FARMA CENTRAL SA/.test(t),'RUC de la CENTRAL (otra sucursal) aparece: '+t.replace(/\s+/g,' ').slice(0,90));
 t=await typ('5551234'); ok(/YA ESTÁ CARGADO[\s\S]*JUANA LOCAL/.test(t),'C.I. cargada: «✅ YA ESTÁ CARGADO … Enter»');
 t=await typ('juana per'); ok(/YA ESTÁ CARGADO[\s\S]*JUANA/.test(t),'por NOMBRE también: '+t.replace(/\s+/g,' ').slice(0,60));
 t=await typ('8887776'); ok(/NO ESTÁ CARGADO/.test(t) && await p.$('.ico-ov .vt-cst [data-cqk]'),'C.I. nueva: «❌ NO ESTÁ CARGADO» con ⚡ Registrarlo ahora');
 ok(/central/.test(t),'avisa que revisó la central de todas las sucursales');
 t=await typ('zzqq nadie'); ok(/NO ESTÁ CARGADO/.test(t),'nombre que no existe: «❌ NO ESTÁ CARGADO»');
 await typ('4164002'); await p.press('.ico-ov [data-cq]','Enter'); await p.waitForTimeout(600);
 ok(await p.evaluate(()=>{ const V=window.__vt.st(), tb=V.tabs.find(x=>x.id===V.cur); const c=V.clients.find(x=>x.id===tb.cid); return !!(c && /FARMA CENTRAL/.test(c.n)); }),'Enter carga el cliente encontrado en la venta');
 // sube los de este aparato a la central
 await p.evaluate(()=>window.__cliCen.push()); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>((window.__ccM['vtcli/cli4']||{}).L||[]).some(r=>/JUANA LOCAL/.test(r.n))),'el cliente de este aparato subió a la central (lo ven las otras sucursales)');
 ok(await p.evaluate(()=>((window.__ccM['vtcli/cli2']||{}).L||[]).filter(r=>r.id==='cx1').length===1),'no duplica en la central el que ya estaba');
 ok(!errs.length,'sin errores '+errs.join('|'));
 await b.close(); } console.log(fail?'❌ t834':'✅ t834'); })();
