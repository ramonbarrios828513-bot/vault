// v1499 · Tabla rápida en «🏢 Sucursales y patronal»: cada funcionario con nombre, sucursal y desplegable de patronal
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const id=await p.evaluate(()=>{ window.__fcEmpPut('e1',{nom:'Empresa Uno',raz:'EMPRESA UNO',t1:'Titular Uno'}); window.__fcEmpPut('e2',{nom:'Empresa Dos',raz:'EMPRESA DOS',t1:'Titular Dos'}); const P=window.__pla.st(); P.cfg.sucs=[{s:'KM7',emp:'EMPRESA UNO',tit:'Titular Uno'}]; P.emps.forEach(e=>{e.suc='KM7'; delete e.pat;}); P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); return P.emps[1].id; }); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelector('#planilla [data-plsp]').click()); await p.waitForTimeout(700);
 const n=await p.evaluate(()=>[document.querySelectorAll('.pl-spov [data-spfun]').length, window.__pla.st().emps.length]); ok(n[0]>=2,'tabla con una fila por funcionario '+n);
 await p.selectOption('.pl-spov [data-spfun="'+id+'"]',{label:'Propia: Titular Dos (EMPRESA DOS)'}); await p.waitForTimeout(500);
 const r=await p.evaluate((id)=>{ const P=window.__pla.st(), E=P.emps.find(e=>e.id===id); return [E.suc,(E.pat||{}).tit,P.cfg.sucs[0].tit, !!document.querySelector('.pl-spov')].join('|'); },id); ok(await p.evaluate(()=>/Guardado/.test((document.querySelector('.pl-spov .sp-ok')||{}).textContent||'')),'muestra ✅ Guardado'); ok(r==='KM7|Titular Dos|Titular Uno|true','cambia solo su patronal, panel sigue abierto '+r);
 await p.selectOption('.pl-spov [data-spfun="'+id+'"]','suc'); await p.waitForTimeout(400);
 const r2=await p.evaluate((id)=>!window.__pla.st().emps.find(e=>e.id===id).pat,id); ok(r2,'volver a «Igual que su sucursal»');
 ok(!errs.length,'sin errores JS '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ '+fail:'TODO OK'); process.exit(fail?1:0); })();
