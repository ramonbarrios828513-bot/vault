// v1466 · el que cuenta y el que autoriza es SIEMPRE el de la sesión abierta en la máquina; nadie elige un nombre
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ delete window.__invTestAuth; delete window.__invOneStep; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.pr=V.pr||{}; V.pr.barFree=false; V.pr.invCopy=true; V.inv=null; V.invH=[]; window.__inv.demo(); V.vendAct='VIRGILIO BARRIOS GAUTO'; window.__plk=0; window.__plkAsk=(w,cb)=>{ window.__plk++; window.__plkW=w; cb('x'); }; window.__vtUsed=0; window.__vtAut=(w,d,cb)=>{ window.__vtUsed++; cb('Otro (PIN)'); }; });
 await p.waitForTimeout(900); const me=await p.evaluate(()=>window.__acc.who()); console.log('sesión:',me);
 await p.evaluate(()=>window.__inv.open()); await p.waitForTimeout(300); await p.click('#invOv [data-iv="abrir"]'); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!window.__inv.st()),'el dueño abre el inventario con su sesión');
 const bar=await p.evaluate(()=>window.__vt.st().arts.dvC.bar[0]); const d=(n)=>{ const x=new Date(); x.setDate(x.getDate()+n); return x.toISOString().slice(0,10); };
 await p.fill('#invQ',bar); await p.press('#invQ','Enter'); await p.waitForTimeout(400); await p.fill('[data-invc] [data-ivr="0"] [data-ivf="v"]',d(300)); await p.fill('[data-invc] [data-ivr="0"] [data-ivf="c"]','4'); await p.click('[data-invc] [data-ivok]'); await p.waitForTimeout(400);
 const by=await p.evaluate(()=>window.__inv.st().it.dvC.by); ok(by.indexOf(me)>=0&&!/VIRGILIO/.test(by),'el conteo queda a nombre de la sesión ('+by+'), NO del cajero elegido en la caja');
 const t=await p.innerText('#invOv'); ok(t.indexOf('Cuenta: 👑 '+me)>=0,'arriba dice con qué sesión se está contando');
 await p.click('#invOv [data-iv="fin1"]'); await p.waitForTimeout(250); await p.click('[data-cf=yes]'); await p.waitForTimeout(250); await p.click('[data-cf=yes]'); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>window.__plk)===1&&await p.evaluate(()=>/TU clave/.test(window.__plkW)),'para cerrar pide la clave del MISMO dueño de la sesión');
 ok(await p.evaluate(()=>window.__vtUsed)===0,'nunca aparece la lista para elegir otro nombre');
 ok(await p.evaluate(()=>window.__inv.st().byNo||window.__inv.st().fase)!=null&&await p.evaluate(()=>window.__inv.st().fase)==='noenc','cierra el conteo');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
