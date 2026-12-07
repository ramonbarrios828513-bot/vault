// v1563 · pedido del dueño: «el acuerdo es que entre de 13 a 23, su sueldo cubre 15 a 23; la idea era no cargar manual» — ⏰ Entra por acuerdo desde: con la carga automática encendida, 13–15 se paga como hora extra igual que cargado a mano; y en tarde-noche el «No vino» elegido a mano se descuenta
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps.find(x=>/F012/.test(x.cod||'')||x.opt&&x.opt.noct==='dif'))); for (let i=1;i<=6;i++) E.sch[i]={e:'15:00',s:'23:00',off:false};
  const all=()=>{ const D={}; for(let d=1;d<=30;d++){ if(new Date(2026,10,d).getDay()) D[d]={e:'13:00',s:'23:00'}; } return D; };
  const run=(solo,D,ae)=>{ E.solo=solo; E.opt=Object.assign({},E.opt); if(ae) E.opt.acEnt=ae; else delete E.opt.acEnt; E.days={'2026-11':D}; const R=window.__pla.calc(E,'2026-11',P.cfg); return {neto:Math.round(R.neto), exD:R.exD, falta:R.falta}; };
  const D2=all(); D2[11]={mot:'falta'}; D2[12]={mot:'falta'};
  return { manual:run(0,all()), auto:run(1,{},'13:00'), autoNo:run(1,{11:{mot:'falta'},12:{mot:'falta'}},'13:00'), manualNo:run(0,D2), sin:run(1,{},'') }; });
 ok(r.auto.neto===r.manual.neto&&r.auto.exD===r.manual.exD&&r.auto.exD>0,'automático con «entra desde 13:00» paga lo mismo que cargar 13–23 a mano ('+r.auto.exD/60+' h extra, neto '+r.auto.neto+')');
 ok(r.sin.exD===0,'sin hora de acuerdo, no hay extra');
 ok(r.manualNo.falta===960&&r.autoNo.neto===r.manualNo.neto,'«No vino» en tarde-noche se descuenta (2 días = 16 h), a mano y en automático');
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[0]; E.solo=1; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(2500);
 ok(await p.evaluate(()=>!!document.querySelector('#planilla .who-bar .pl-acent input[data-placent]')),'con ENCENDIDO aparece «⏰ Entra por acuerdo desde» al lado del funcionario');
 // v1565 · regla: tarde-noche es SIEMPRE 15–23; si su horario programado es 13–23, lo de 13 a 15 es hora extra diurna (valor base) — automático y a mano dan lo mismo que programar 15–23 y cargar 13–23
 const t=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps.find(x=>/F012/.test(x.cod||'')))); const all=()=>{ const D={}; for(let d=1;d<=30;d++){ if(new Date(2026,10,d).getDay()) D[d]={e:'13:00',s:'23:00'}; } return D; };
  const run=(sch,solo,D)=>{ for (let i=1;i<=6;i++) E.sch[i]={e:sch,s:'23:00',off:false}; E.solo=solo; delete E.opt.acEnt; E.days={'2026-11':D}; const R=window.__pla.calc(E,'2026-11',P.cfg); return {neto:Math.round(R.neto),exD:R.exD}; };
  return {ref:run('15:00',0,all()), auto13:run('13:00',1,{}), man13:run('13:00',0,all())}; });
 ok(t.auto13.neto===t.ref.neto&&t.man13.neto===t.ref.neto&&t.ref.exD===3000,'horario 13–23 en tarde-noche: 13 a 15 = '+t.ref.exD/60+' h extra diurna, igual en automático y a mano (neto '+t.ref.neto+')');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t762 FALLA'); process.exit(1); } })();
