// v1498 · Patronal por funcionario: sigue en su sucursal, solo cambia su patronal (recibo); los demás de la sucursal no cambian
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const ids=await p.evaluate(()=>{ window.__fcEmpPut('e1',{nom:'Empresa Uno',raz:'EMPRESA UNO',t1:'Titular Uno'}); window.__fcEmpPut('e2',{nom:'Empresa Dos',raz:'EMPRESA DOS',t1:'Titular Dos'}); const P=window.__pla.st(); P.cfg.sucs=[{s:'KM7',emp:'EMPRESA UNO',tit:'Titular Uno'}]; P.emps[0].suc='KM7'; P.emps[1].suc='KM7'; delete P.emps[0].pat; delete P.emps[1].pat; P.cur.emp=P.emps[0].id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); return [P.emps[0].id,P.emps[1].id]; }); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelector('#planilla [data-plg="ficha"]').click()); await p.waitForTimeout(900);
 const t=await p.evaluate(()=>document.getElementById('pfPAT').selectedOptions[0].text); ok(/Igual que su sucursal KM7 → Titular Uno/.test(t),'por defecto: la de su sucursal ('+t+')');
 await p.selectOption('#pfPAT',{label:'Propia: Empresa Dos · titular Titular Dos'}); await p.waitForTimeout(500); await p.evaluate(()=>{ const x=document.querySelector('.ico-ov .ico-h button'); if(x) x.click(); }); await p.waitForTimeout(600);
 const r=await p.evaluate((ids)=>{ const P=window.__pla.st(), a=P.emps.find(e=>e.id===ids[0]), c=P.emps.find(e=>e.id===ids[1]); return [a.suc, (a.pat||{}).tit, P.cfg.sucs[0].tit, c.pat?'x':'-'].join('|'); },ids);
 ok(r==='KM7|Titular Dos|Titular Uno|-','sigue en KM7, su patronal propia; la sucursal y el otro no cambian '+r);
 const h=await p.evaluate(()=>{ const P=window.__pla.st(); return window.__plRecHTML ? '' : document.body.innerHTML.length; }); 
 ok(!errs.length,'sin errores JS '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ '+fail:'TODO OK'); process.exit(fail?1:0); })();
