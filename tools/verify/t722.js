// v1497 · Ficha: campo «🏢 Patronal de [sucursal]» debajo de ① Sucursal; guardar pone titular a la sucursal
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ window.__fcEmpPut('e1',{nom:'Empresa Uno',raz:'EMPRESA UNO',t1:'Titular Uno'}); window.__fcEmpPut('e2',{nom:'Empresa Dos',raz:'EMPRESA DOS',t1:'Titular Dos'}); const P=window.__pla.st(); P.cfg.sucs=[{s:'KM7',emp:'X',tit:'Mamá'}]; P.emps[0].suc='KM7'; P.cur.emp=P.emps[0].id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelector('#planilla [data-plg="ficha"]').click()); await p.waitForTimeout(900);
 const has=await p.evaluate(()=>{ const s=document.getElementById('pfPAT'); return s?s.innerText:''; }); ok(/Titular Uno/.test(has)&&/Titular Dos/.test(has),'campo patronal en la ficha con las empresas');
 await p.selectOption('#pfPAT',{label:'Empresa Uno · titular Titular Uno'}); await p.evaluate(()=>document.querySelector('[data-pfsave]').click()); await p.waitForTimeout(900);
 const s=await p.evaluate(()=>{ const x=window.__pla.st().cfg.sucs.find(z=>z.s==='KM7'); return x?x.tit+':'+x.emp:'-'; }); ok(s==='Titular Uno:EMPRESA UNO','KM7 quedó con la patronal elegida '+s);
 ok(!errs.length,'sin errores JS '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ '+fail:'TODO OK'); process.exit(fail?1:0); })();
