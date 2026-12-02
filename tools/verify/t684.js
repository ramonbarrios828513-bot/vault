// v1450 · un inventario abierto antes de v1447 (sin sala) se comparte al abrir la pantalla; botón Buscar en la otra máquina
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const STORE={};
const fake = ()=>{ delete window.__invNetOK; const call=(op,a,b)=>window.__fsDown?Promise.reject(new Error('down')):window.__fs(op,a,b); window.__famFB=async()=>({ db:{}, F:{ doc:(db,...p)=>({path:p.join('/')}), collection:(db,...p)=>({cpath:p.join('/')}), setDoc:(r,d)=>call('set',r.path,d), getDoc:async(r)=>{ const d=await call('get',r.path); return {exists:()=>!!d, data:()=>d}; }, deleteDoc:(r)=>call('del',r.path), runTransaction:async(db,fn)=>fn({ get:async(r)=>{ const d=await call('get',r.path); return {exists:()=>!!d, data:()=>d}; }, set:(r,d)=>call('set',r.path,d) }), onSnapshot:(c,cb)=>{ let on=true; const tick=async()=>{ if(!on) return; const L=await window.__fs('list',c.cpath); cb({ forEach:(f)=>L.forEach(([id,d])=>f({id, data:()=>d})) }); setTimeout(tick,300); }; tick(); return ()=>{ on=false; }; } } }); };
(async()=>{
 const A=await setup({vp:{width:1366,height:900}}), Bm=await setup({vp:{width:412,height:880}});
 for (const P of [A.p,Bm.p]) { await P.exposeFunction('__fs',(op,a,b)=>{ if(op==='set'){ STORE[a]=JSON.parse(JSON.stringify(b)); return null; } if(op==='get') return STORE[a]||null; if(op==='del'){ delete STORE[a]; return null; } if(op==='list') return Object.keys(STORE).filter(k=>k.startsWith(a+'/')).map(k=>[k.slice(a.length+1),STORE[k]]); }); await P.evaluate(fake); }
 const prep=async(P,name,user)=>{ await P.evaluate(([name,user])=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.inv=null; V.invH=[]; V.pr.invCopy=true; V.obj=Object.assign(V.obj||{},{suc:'KM 8'}); V.vendAct=user; window.__inv.demo(); localStorage.setItem('bn-inv-devname',name); window.__vtAut=(w,d,cb)=>cb('E (encargado)'); },[name,user]); };
 await prep(A.p,'💻 PC Caja 1','Ramón'); await prep(Bm.p,'📱 Celular Ana','Ana');
 await A.p.waitForTimeout(600); await A.p.evaluate(()=>window.__inv.open()); await A.p.waitForTimeout(300); await A.p.click('#invOv [data-iv="abrir"]'); await A.p.waitForTimeout(800);
 // simula inventario viejo: sin sala y nada publicado
 await A.p.evaluate(()=>{ const I=window.__inv.st(); delete I.room; delete I.master; delete I.masterName; document.querySelectorAll('#invOv').forEach(x=>x.remove()); });
 for (const k of Object.keys(STORE)) delete STORE[k];
 await Bm.p.waitForTimeout(300); await Bm.p.evaluate(()=>window.__inv.open()); await Bm.p.waitForTimeout(900);
 let tb=await Bm.p.innerText('#invOv'); ok(!/Hay un inventario ABIERTO/.test(tb)&&/Sucursal: KM 8/.test(tb)&&/Buscar inventario abierto/.test(tb),'antes: el celular no lo ve y muestra sucursal + botón Buscar');
 await A.p.evaluate(()=>window.__inv.open()); await A.p.waitForTimeout(900);
 ok(!!Object.keys(STORE).find(k=>k.endsWith('/head'))&&await A.p.evaluate(()=>!!window.__inv.st().room),'al abrir la pantalla en la notebook, el inventario viejo se comparte');
 await Bm.p.click('#invOv [data-iv="buscar"]'); await Bm.p.waitForTimeout(900);
 tb=await Bm.p.innerText('#invOv'); ok(/Hay un inventario ABIERTO/.test(tb)&&/PC Caja 1/.test(tb),'con 🔄 Buscar, el celular lo encuentra y se puede unir');
 const hasAbrir=await Bm.p.$('#invOv [data-iv="abrir"]'); if(hasAbrir){ await hasAbrir.click(); await Bm.p.waitForTimeout(900); const al=await Bm.p.evaluate(()=>document.body.innerText); ok(/Ya hay un inventario ABIERTO/.test(al)&&!(await Bm.p.evaluate(()=>!!window.__inv.st())),'el celular NO puede abrir otro inventario general: lo manda a Unir'); } else ok(true,'el botón abrir no se muestra cuando hay uno abierto');
 ok(/Cuenta: \S/.test(tb),'muestra con qué cuenta cuenta esta máquina');
 ok(!A.errs.length&&!Bm.errs.length,'sin errores '+A.errs.concat(Bm.errs).slice(0,3).join(' | '));
 await A.b.close(); await Bm.b.close(); process.exit(fail?1:0); })();
