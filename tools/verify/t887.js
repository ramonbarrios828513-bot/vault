// v1755-1756 · 📤 Pasar funcionarios al Sistema Grupo Nissi (solo funcionarios + planilla real de noviembre)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const W of [1366,360]) { const {b,p,errs}=await setup({vp:{width:W,height:W>500?900:740}});
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; P.emps.push({id:'e1',cod:'F001',n:'ANA',sal:3044000,suc:'KM7',ing:'2020-03-10',mod:'ips',opt:{},days:{},con:{},pagReal:{[mon]:{neto:2800000}},vac:[{ini:'2025-01-02',fin:'2025-01-15',dias:12,per:'año 4'}]}); P.emps.push({id:'e2',cod:'F002',n:'BETO',sal:3044000,suc:'KM8',mod:'fac',estado:'DE BAJA',opt:{},days:{},con:{}}); P.emps.push({id:'e3',cod:'F003',n:'CARO',sal:3044000,suc:'KM8',mod:'mixto',opt:{},days:{},con:{}}); P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1500));
   window.__dl=null; const oc=URL.createObjectURL; URL.createObjectURL=function(bl){ bl.text().then(t=>{window.__dl=t;}); return oc.call(URL,bl); }; HTMLAnchorElement.prototype.click=function(){ window.__dlName=this.download; }; });
 const bt=await p.$('#planilla [data-plh="gnx"]'); ok(!!bt, W+' botón «Pasar funcionarios al Sistema Grupo Nissi»');
 if(bt){ await bt.click(); await p.waitForTimeout(600); const r=await p.evaluate(()=>({t:window.__dl,n:window.__dlName})); let J=null; try{J=JSON.parse(r.t);}catch(e){}
  ok(J && J.formato==='gn-funcionarios' && J.emps.length===3 && J.mon==='2026-11', W+' archivo con 3 funcionarios ('+r.n+')');
  ok(J && J.emps[0].ing==='2020-03-10' && J.emps[0].mes && J.emps[0].mes.neto===2800000 && J.emps[0].vac.length===1 && !('days' in J.emps[0]) && !('con' in J.emps[0]), W+' solo datos de la ficha, vacaciones y neto de noviembre (sin marcaciones ni conceptos)');
  ok(J && J.emps[0].mod==='ips' && J.emps[1].mod==='sin' && J.emps[2].mod==='ips' && J.emps[1].inact===1 && J.emps[0].inact===0, W+' IPS como lo ve la planilla (con / mixto = IPS · factura = sin IPS) y los dados de baja'); }
 ok(!errs.length, W+' sin errores '+errs.join(' | ')); await b.close(); }
 process.exit(fail?1:0); })();
