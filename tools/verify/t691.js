// v1461 · 🚪 salir del inventario unido y ✏️ cambiar sucursal · el celular NO tiene productos: cuenta con la lista que sube la máquina principal (por la central) · inventario en varias máquinas: la principal abre; otra máquina se une, cuenta y su conteo llega a la principal; la barra ya contada en otra máquina queda bloqueada con máquina, usuario y hora
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const STORE={}; let VER=1;
const fake = ()=>{ delete window.__invNetOK; window.__famFB=undefined; window.__nube={on:true}; window.__nubeOp=(o)=>window.__cs(o); };
(async()=>{
 const A=await setup({vp:{width:1366,height:900}}), Bm=await setup({vp:{width:412,height:880}});
 for (const P of [A.p,Bm.p]) { await P.exposeFunction('__cs',(o)=>{ const p=o.p; if(o.op==='get') return STORE[p]?STORE[p].d:null; if(o.op==='set'){ STORE[p]={d:JSON.stringify(o.d),t:VER++}; return true; } if(o.op==='rget') return STORE[p]?[STORE[p].d,STORE[p].t]:null; if(o.op==='rset'){ const cur=STORE[p]; if(cur && (o.base==null || cur.t>o.base)) return {c:1,t:cur.t,d:cur.d}; STORE[p]={d:JSON.stringify(o.d),t:VER++}; return {t:STORE[p].t}; } if(o.op==='list'){ const pre=p+'/'; return Object.keys(STORE).filter(k=>k.startsWith(pre)&&!k.slice(pre.length).includes('/')).map(k=>[k,STORE[k].d]); } if(o.op==='ver') return {min:0}; return null; }); await P.evaluate(fake); }
 const prep=async(P,name,user,noArts)=>{ await P.evaluate(([name,user,noArts])=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.inv=null; V.invH=[]; V.pr.invCopy=true; V.obj=Object.assign(V.obj||{},{suc:'KM 8'}); V.vendAct=user; if(!noArts) window.__inv.demo(); else { V.arts={}; V.pres={}; V.lotes={}; V.stk={}; V.sold={}; } localStorage.setItem('bn-inv-devname',name); window.__vtAut=(w,d,cb)=>cb('E (encargado)'); },[name,user,!!noArts]); };
 await prep(A.p,'💻 PC Caja 1','Ramón'); await prep(Bm.p,'📱 Celular Ana','Ana',true); ok(await Bm.p.evaluate(()=>Object.keys(window.__vt.st().arts||{}).length===0),'el celular arranca SIN productos propios');
 await A.p.waitForTimeout(600); await A.p.evaluate(()=>window.__inv.open()); await A.p.waitForTimeout(300); await A.p.click('#invOv [data-iv="abrir"]'); await A.p.waitForTimeout(800);
 ok(!!Object.keys(STORE).find(k=>k.endsWith('/head')),'la máquina principal publica el inventario abierto');
 await Bm.p.waitForTimeout(400); await Bm.p.evaluate(()=>window.__inv.open()); await Bm.p.waitForTimeout(900);
 const tb=await Bm.p.innerText('#invOv'); ok(/Hay un inventario ABIERTO/.test(tb)&&/PC Caja 1/.test(tb),'el celular ve el inventario abierto en «PC Caja 1» y puede unirse');
 await Bm.p.click('#invOv [data-iv="unir"]'); await Bm.p.waitForTimeout(800);
  ok(await Bm.p.evaluate(()=>window.__inv.st()&&window.__inv.st().remote===true),'unido');
 ok(/sucursal KM 8/.test(await Bm.p.innerText('#invOv')),'muestra de qué sucursal es el inventario unido');
 await Bm.p.click('#invOv [data-iv="salir"]'); await Bm.p.waitForSelector('.ask-ov [data-ak=yes], [data-cf=yes]'); await Bm.p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await Bm.p.waitForTimeout(500);
 ok(await Bm.p.evaluate(()=>!window.__inv.st()),'🚪 Salir deja al celular sin inventario (no borra nada de la principal)');
 ok(await A.p.evaluate(()=>!!window.__inv.st()),'la principal sigue con su inventario');
 await Bm.p.click('#invOv [data-iv="sucpick"]'); await Bm.p.waitForSelector('.ask-ov .ask-in'); await Bm.p.fill('.ask-ov .ask-in','franco'); await Bm.p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await Bm.p.waitForTimeout(400);
 ok(await Bm.p.evaluate(()=>window.__vt.st().obj.suc)==='Franco','✏️ Cambiar sucursal deja la máquina en Franco');
 ok(!A.errs.length&&!Bm.errs.length,'sin errores '+A.errs.concat(Bm.errs).slice(0,3).join(' | '));
 await A.b.close(); await Bm.b.close(); process.exit(fail?1:0); })();
