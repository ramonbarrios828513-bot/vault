// v1448 · sin internet no se inventaría: no deja unirse, ni contar, ni cerrar fases; avisa «MÁQUINA SIN INTERNET»
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const STORE={};
const fake = ()=>{ delete window.__invNetOK; const call=(op,a,b)=>window.__fsDown?Promise.reject(new Error('down')):window.__fs(op,a,b); window.__famFB=async()=>({ db:{}, F:{ doc:(db,...p)=>({path:p.join('/')}), collection:(db,...p)=>({cpath:p.join('/')}), setDoc:(r,d)=>call('set',r.path,d), getDoc:async(r)=>{ const d=await call('get',r.path); return {exists:()=>!!d, data:()=>d}; }, deleteDoc:(r)=>call('del',r.path), runTransaction:async(db,fn)=>fn({ get:async(r)=>{ const d=await call('get',r.path); return {exists:()=>!!d, data:()=>d}; }, set:(r,d)=>call('set',r.path,d) }), onSnapshot:(c,cb)=>{ let on=true; const tick=async()=>{ if(!on) return; const L=await window.__fs('list',c.cpath); cb({ forEach:(f)=>L.forEach(([id,d])=>f({id, data:()=>d})) }); setTimeout(tick,300); }; tick(); return ()=>{ on=false; }; } } }); };
(async()=>{
 const A=await setup({vp:{width:1366,height:900}}), Bm=await setup({vp:{width:412,height:880}});
 for (const P of [A.p,Bm.p]) { await P.exposeFunction('__fs',(op,a,b)=>{ if(op==='set'){ STORE[a]=JSON.parse(JSON.stringify(b)); return null; } if(op==='get') return STORE[a]||null; if(op==='del'){ delete STORE[a]; return null; } if(op==='list') return Object.keys(STORE).filter(k=>k.startsWith(a+'/')).map(k=>[k.slice(a.length+1),STORE[k]]); }); await P.evaluate(fake); }
 const prep=async(P,name,user)=>{ await P.evaluate(([name,user])=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.inv=null; V.invH=[]; V.pr.invCopy=true; V.obj=Object.assign(V.obj||{},{suc:'KM 8'}); V.vendAct=user; window.__inv.demo(); localStorage.setItem('bn-inv-devname',name); window.__vtAut=(w,d,cb)=>cb('E (encargado)'); },[name,user]); };
 await prep(A.p,'💻 PC Caja 1','Ramón'); await prep(Bm.p,'📱 Celular Ana','Ana');
 await A.p.waitForTimeout(600); await A.p.evaluate(()=>window.__inv.open()); await A.p.waitForTimeout(300); await A.p.click('#invOv [data-iv="abrir"]'); await A.p.waitForTimeout(800);
 ok(!!Object.keys(STORE).find(k=>k.endsWith('/head')),'la máquina principal publica el inventario abierto');
 await Bm.p.waitForTimeout(400); await Bm.p.evaluate(()=>window.__inv.open()); await Bm.p.waitForTimeout(900);
 const tb=await Bm.p.innerText('#invOv'); ok(/Hay un inventario ABIERTO/.test(tb)&&/PC Caja 1/.test(tb),'el celular ve el inventario abierto en «PC Caja 1» y puede unirse');
 // el celular SIN internet no puede unirse
 await Bm.p.evaluate(()=>{ Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>false}); });
 await Bm.p.click('#invOv [data-iv="unir"]'); await Bm.p.waitForTimeout(800);
 let al=await Bm.p.evaluate(()=>document.body.innerText); ok(/MÁQUINA SIN INTERNET/.test(al)&&/unirse al inventario/.test(al),'sin internet: el celular no se puede unir y avisa');
 ok(await Bm.p.evaluate(()=>!window.__inv.st()),'sin internet: el celular quedó sin inventario');
 await Bm.p.evaluate(()=>{ document.querySelectorAll('.vt-ov').forEach(x=>{ if(x.style.zIndex==='2147483600') x.remove(); }); Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>true}); });
 await Bm.p.evaluate(()=>{ document.querySelectorAll('#invOv').forEach(x=>x.remove()); window.__inv.open(); }); await Bm.p.waitForTimeout(900);
 await Bm.p.click('#invOv [data-iv="unir"]'); await Bm.p.waitForTimeout(900);
 ok(await Bm.p.evaluate(()=>window.__inv.st()&&window.__inv.st().remote===true),'con internet: se une');
 // se cae el servidor: no deja contar
 const bars=await A.p.evaluate(()=>{ const V=window.__vt.st(); return {C:V.arts.dvC.bar[0]}; });
 await Bm.p.evaluate(()=>{ window.__fsDown=true; });
 await Bm.p.fill('#invQ',bars.C); await Bm.p.press('#invQ','Enter'); await Bm.p.waitForTimeout(1200);
 al=await Bm.p.evaluate(()=>document.body.innerText); ok(/MÁQUINA SIN INTERNET/.test(al)&&!(await Bm.p.$('[data-invc]')),'sin conexión al servidor: no abre el conteo y avisa');
 // la principal sin internet no puede cerrar el conteo
 await A.p.evaluate(()=>{ window.__fsDown=true; });
 await A.p.click('#invOv [data-iv="fin1"]'); await A.p.waitForSelector('.ask-ov [data-ak=yes], [data-cf=yes]'); await A.p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await A.p.waitForTimeout(1500); await A.p.waitForTimeout(250); if (await A.p.$('.ask-ov [data-ak=yes], [data-cf=yes]')) await A.p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await A.p.waitForTimeout(300);
 al=await A.p.evaluate(()=>document.body.innerText); ok(/MÁQUINA SIN INTERNET/.test(al),'la principal sin internet no puede cerrar el conteo');
 ok(await A.p.evaluate(()=>window.__inv.st().fase)==='cont','sigue en conteo');
 ok(!A.errs.length&&!Bm.errs.length,'sin errores '+A.errs.concat(Bm.errs).slice(0,3).join(' | '));
 await A.b.close(); await Bm.b.close(); process.exit(fail?1:0); })();
