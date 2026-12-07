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
 // v1567 · en «Cómo se calcula» los renglones de tarde-noche dicen lo real, y en la ficha está «⏰ Hora de entrada» con el turno que tiene que cumplir
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>/F012/.test(x.cod||'')); for (let i=1;i<=6;i++) E.sch[i]={e:'13:00',s:'23:00',off:false}; E.solo=1; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days['2026-11']={4:{mot:'falta'}}; window.__pla.open(); }); await p.waitForTimeout(3500);
 const cc=await p.evaluate(()=>{ const x=document.querySelector('#planilla .pl-extbox'); return x?x.innerText:''; });
 ok(/Horas de su turno 15:00–23:00 que no trabajó/.test(cc)&&/Horas extra fuera de su turno 15:00–23:00/.test(cc)&&/miércoles 4/.test(cc),'«Cómo se calcula» dice: horas de su turno 15–23 que no trabajó (con el día) y horas extra fuera de su turno');
 await p.evaluate(()=>{ const b=[...document.querySelectorAll('#planilla button')].find(x=>/FICHA Y CAMBIOS/i.test(x.textContent)); if(b) b.click(); }); await p.waitForTimeout(1500);
 ok(await p.evaluate(()=>/Hora de entrada/.test((document.querySelector('.pl-acf')||{}).innerText||'')&&/Turno que tiene que cumplir/.test(document.querySelector('.pl-acf').innerText)),'la ficha muestra el turno que tiene que cumplir y el «⏰ Hora de entrada»');
 // v1568 · el cartel de arriba explica bien: «Su turno: tarde-noche 15:00 a 23:00 · de 13:00 a 15:00 = HORA EXTRA diurna»
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>/F012/.test(x.cod||'')); E.opt.acEnt='13:00'; window.__pla.open(); }); await p.waitForTimeout(2500);
 const hint=await p.evaluate(()=>((document.querySelector('#planilla .pl-acent small')||{}).textContent)||'');
 ok(/tarde-noche 15:00 a 23:00/.test(hint)&&/de 13:00 a 15:00 = HORA EXTRA/.test(hint),'el cartel dice: '+hint);
 // v1570 · tarde-noche configurable: la base son las ÚLTIMAS 8 h de su horario (16–00 → base 16–00 sin extra; 13–00 → base 16–00 y 13 a 16 = 3 h extra diurnas por día)
 const c=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps.find(x=>/F013/.test(x.cod||'')))); const run=(e,s2)=>{ for (let i=1;i<=6;i++) E.sch[i]={e:e,s:s2,off:false}; E.solo=1; delete E.opt.acEnt; E.days={'2026-11':{}}; const R=window.__pla.calc(E,'2026-11',P.cfg); return {neto:Math.round(R.neto),exD:R.exD,exN:R.turnoEst&&R.turnoEst.exN,falta:R.falta}; }; return {c16:run('16:00','00:00'), c13:run('13:00','00:00')}; });
 ok(c.c16.exD===0&&c.c16.falta===0,'16:00–00:00 (como Celia): son sus 8 h, sin extra ni descuento');
 ok(c.c13.exD===25*180&&c.c13.neto>c.c16.neto,'13:00–00:00: base 16–00 y 13 a 16 = 3 h extra diurnas por día ('+c.c13.exD/60+' h en el mes)');
 // v1571 · turno 15–23 + entra 13:00 y sale 00:00 → 2 h extra diurna antes y 1 h extra nocturna +30 % después, cada día, en automático (igual que cargarlo a mano)
 const v=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps.find(x=>/F012/.test(x.cod||'')))); for (let i=1;i<=6;i++) E.sch[i]={e:'15:00',s:'23:00',off:false};
  const all=()=>{ const D={}; for(let d=1;d<=30;d++){ if(new Date(2026,10,d).getDay()) D[d]={e:'13:00',s:'00:00'}; } return D; };
  E.solo=0; delete E.opt.acEnt; delete E.opt.acSal; E.days={'2026-11':all()}; const R1=window.__pla.calc(E,'2026-11',P.cfg);
  E.solo=1; E.opt.acEnt='13:00'; E.opt.acSal='00:00'; E.days={'2026-11':{}}; const R2=window.__pla.calc(E,'2026-11',P.cfg);
  return {m:Math.round(R1.neto), a:Math.round(R2.neto), exD:R2.exD, exN:R2.turnoEst&&R2.turnoEst.exN}; });
 ok(v.a===v.m&&v.exD===25*120&&v.exN===25*60,'entra 13 y sale 00 (turno 15–23): '+v.exD/60+' h extra diurnas + '+v.exN/60+' h extra nocturnas, igual que a mano (neto '+v.a+')');
 // v1572 · Celia 16–00 cobra sus 4 h de diferencia nocturna por día; y quien sale después de su turno no cobra esa hora dos veces (solo extra nocturna +30 %, no además diferencia)
 const n=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps.find(x=>/F013/.test(x.cod||'')))); E.solo=1; delete E.opt.acEnt; delete E.opt.acSal; E.days={'2026-11':{}}; const C1=window.__pla.calc(E,'2026-11',P.cfg); for (let i=1;i<=6;i++) E.sch[i]={e:'15:00',s:'23:00',off:false}; E.opt.acSal='00:00'; const C2=window.__pla.calc(E,'2026-11',P.cfg); return {celia:C1.nocTN, tn:C2.nocTN, exN:C2.turnoEst&&C2.turnoEst.exN}; });
 ok(n.celia===25*240,'Celia 16–00: '+n.celia/60+' h de diferencia nocturna (4 h × 25 días)');
 ok(n.tn===25*180&&n.exN===25*60,'turno 15–23 que sale a las 00: 3 h/día de diferencia + 1 h/día extra nocturna, sin pagar dos veces');
 // v1573 · el resumen detallado dice: antes de su turno (13 a 15) tantas h × valor; después de su turno (23 a 00) tantas h × valor +30 %; y que cumplió su turno de 8 h
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>/F012/.test(x.cod||'')); for (let i=1;i<=6;i++) E.sch[i]={e:'15:00',s:'23:00',off:false}; E.solo=1; E.opt.acEnt='13:00'; E.opt.acSal='00:00'; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days['2026-11']={}; window.__pla.open(); }); await p.waitForTimeout(3000);
 await p.evaluate(()=>{ const b=[...document.querySelectorAll('#planilla .pl-msum button')].find(x=>/Visualizar/.test(x.textContent)); if(b) b.click(); }); await p.waitForTimeout(800);
 const det=await p.evaluate(()=>document.querySelector('#planilla .pl-msum').innerText);
 ok(/Horas extra ANTES de su turno \(de 13:00 a 15:00\)/.test(det)&&/Horas extra DESPUÉS de su turno \(de 23:00 a 00:00\)/.test(det)&&/8 h sin corte/.test(det)&&!/\+50%/.test(det),'el detalle dice antes/después de su turno con horas y valor, y su turno de 8 h');
 // v1573 · el cuadro del funcionario no se deforma (el renglón «⏰ Entra a las» ocupa todo el ancho)
 ok(await p.evaluate(()=>{ const w=document.querySelector('#planilla .who-bar'); return w&&w.getBoundingClientRect().height<600; }),'el cuadro del funcionario mantiene su tamaño normal');
 // v1575 · Celia ENCENDIDA con «Entra a las 16:00» (la misma hora de su turno): sigue la carga automática, sin descontar el mes
 const ce=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps.find(x=>/F013/.test(x.cod||'')))); E.solo=1; E.opt.acEnt='16:00'; E.opt.acSal='00:00'; E.days={'2026-11':{}}; const R=window.__pla.calc(E,'2026-11',P.cfg); return {falta:R.falta, neto:Math.round(R.neto), noc:R.nocTN}; });
 ok(ce.falta===0&&ce.noc===25*240,'Celia encendida con entrada 16:00 y salida 00:00: no descuenta nada y cobra sus 4 h de diferencia por día (neto '+ce.neto+')');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t762 FALLA'); process.exit(1); } })();
