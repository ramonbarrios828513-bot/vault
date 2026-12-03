// v1447 · inventario en varias máquinas: la principal abre; otra máquina se une, cuenta y su conteo llega a la principal; la barra ya contada en otra máquina queda bloqueada con máquina, usuario y hora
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
 await Bm.p.click('#invOv [data-iv="unir"]'); await Bm.p.waitForTimeout(800);
 ok(await Bm.p.evaluate(()=>window.__inv.st()&&window.__inv.st().remote===true),'el celular quedó unido al inventario');
 const d=(n)=>{ const x=new Date(); x.setDate(x.getDate()+n); return x.toISOString().slice(0,10); };
 const bars=await A.p.evaluate(()=>{ const V=window.__vt.st(); return {A:V.arts.dvA.bar[0], C:V.arts.dvC.bar[0]}; });
 // el celular cuenta Alcohol
 await Bm.p.fill('#invQ',bars.C); await Bm.p.press('#invQ','Enter'); await Bm.p.waitForTimeout(700);
 await Bm.p.fill('[data-invc] [data-ivr="0"] [data-ivf="v"]',d(365)); await Bm.p.fill('[data-invc] [data-ivr="0"] [data-ivf="c"]','11'); await Bm.p.click('[data-invc] [data-ivok]'); await Bm.p.waitForTimeout(1200);
 const stA=await A.p.evaluate(()=>{ const V=window.__vt.st(); return {st:V.stk.dvC-(V.sold.dvC||0), by:(window.__inv.st().it.dvC||{}).by}; });
 ok(stA.st===11&&/Ana/.test(stA.by||''),'el conteo del celular llega a la principal y se aplica (Alcohol = 11, por Ana): '+JSON.stringify(stA));
 // la PC intenta contar Alcohol → bloqueado
 await A.p.fill('#invQ',bars.C); await A.p.press('#invQ','Enter'); await A.p.waitForTimeout(800);
 const msg=await A.p.evaluate(()=>document.body.innerText);
 ok(/YA FUE INVENTARIADO/.test(msg)&&/Celular Ana/.test(msg)&&/\d\d:\d\d:\d\d/.test(msg)&&!(await A.p.$('[data-invc]')),'en la PC: «ya fue inventariado en otra máquina» con máquina, usuario y hora hh:mm:ss');
 await A.p.evaluate(()=>document.querySelectorAll('.ss-ov,.vt-ss,.ico-ov').forEach(o=>{ if(o.id!=='invOv') o.remove(); }));
 // la PC abre Kitadol; el celular no puede mientras se cuenta
 await A.p.fill('#invQ',bars.A); await A.p.press('#invQ','Enter'); await A.p.waitForTimeout(700);
 await Bm.p.fill('#invQ',bars.A); await Bm.p.press('#invQ','Enter'); await Bm.p.waitForTimeout(800);
 ok(/LO ESTÁ CONTANDO AHORA/.test(await Bm.p.evaluate(()=>document.body.innerText))&&/PC Caja 1/.test(await Bm.p.evaluate(()=>document.body.innerText)),'mientras la PC cuenta Kitadol, el celular no lo puede tomar');
 // la principal pasa a no encontrados → el celular se entera
 await A.p.evaluate(()=>document.querySelector('[data-invc] [data-x]').click()); await A.p.waitForTimeout(300);
 await A.p.click('#invOv [data-iv="fin1"]'); await A.p.waitForSelector('.ask-ov [data-ak=yes], [data-cf=yes]'); await A.p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await A.p.waitForTimeout(1200); await A.p.waitForTimeout(250); if (await A.p.$('.ask-ov [data-ak=yes], [data-cf=yes]')) await A.p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await A.p.waitForTimeout(300);
 ok(await Bm.p.evaluate(()=>window.__inv.st().fase)==='noenc','el celular pasa solo a «No encontrados» cuando la principal cierra el conteo');
 ok(!A.errs.length&&!Bm.errs.length,'sin errores '+A.errs.concat(Bm.errs).slice(0,3).join(' | '));
 await A.b.close(); await Bm.b.close(); process.exit(fail?1:0); })();
