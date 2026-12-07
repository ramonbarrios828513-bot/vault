// v1558 · regla del dueño: «lo que se decide a mano SIEMPRE manda» — si en un día se elige «No vino a trabajar» (u otro motivo de ausencia), se descuenta aunque la fila tuviera horas cargadas (automáticas o viejas), y al elegirlo se borran esas horas de la fila
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[0]; E.solo=1; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={7:{e:'15:00',s:'23:00'},14:{e:'15:00',s:'23:00'},21:{trab:1},28:{}}; window.__pla.open(); }); await p.waitForTimeout(2500);
 const neto=()=>p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>x.id===P.cur.emp); return Math.round(window.__pla.calc(E,'2026-11',P.cfg).neto); });
 const n0=await neto();
 for (const d of ['7','14','21','28']) { const s=p.locator('#planilla .pl-tb > .pl-r[data-d="'+d+'"] select.pl-st'); await s.scrollIntoViewIfNeeded(); await s.click(); await p.keyboard.press('Escape'); await s.selectOption('falta'); await p.waitForTimeout(1200); const si=await p.$('.ask-ov button:has-text("Sí")'); if(si){ await si.click(); await p.waitForTimeout(1000); } }
 const n1=await neto();
 const st=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>x.id===P.cur.emp); return JSON.stringify([7,14,21,28].map(d=>E.days['2026-11'][d])); });
 ok(n0-n1>4*100000,'los 4 sábados con «No vino a trabajar» SE DESCUENTAN: con horas guardadas, con «Trabajó» marcado o con horas automáticas (neto '+n0+' → '+n1+')');
 ok(!/"e"|"s"|trab/.test(st),'al elegir «No vino» se borran las horas y el «Trabajó» de esa fila: '+st);
 ok(await p.evaluate(()=>!document.querySelector('#planilla .pl-tb > .pl-r[data-d="28"] input[data-k="e"]').value),'las horas automáticas ya no se muestran en la fila');
 // aunque quedaran horas viejas guardadas, el motivo elegido a mano manda
 const n2=await p.evaluate(()=>{ const P=window.__pla.st(); const E=Object.assign({},P.emps.find(x=>x.id===P.cur.emp)); E.days={'2026-11':{28:{e:'15:00',s:'23:00',mot:'falta'}}}; const a=window.__pla.calc(E,'2026-11',P.cfg).neto; E.days={'2026-11':{28:{mot:'falta'}}}; const b=window.__pla.calc(E,'2026-11',P.cfg).neto; return Math.round(a)===Math.round(b); });
 ok(n2,'con horas viejas guardadas y motivo «No vino», el cálculo es el mismo que sin horas');
 // v1560 · aunque en «Cómo se le paga» esté «No descontar faltas», el «No vino … se descuenta» elegido a mano se descuenta igual (las horas sueltas siguen sin descontarse)
 const q=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps[10])); E.solo=1; E.opt=Object.assign({},E.opt,{falta:false}); const c=D=>{ E.days={'2026-11':D}; return Math.round(window.__pla.calc(E,'2026-11',P.cfg).neto); }; return {base:c({}), sab:c({7:{mot:'falta'},14:{mot:'falta'},21:{mot:'falta'},28:{mot:'falta'}}), tarde:c({3:{e:'08:00',s:'15:30'}}), vac:c({7:{mot:'vac'}}) }; });
 ok(q.sab<q.base,'con «No descontar faltas», los 4 sábados «No vino» se descuentan igual ('+q.base+' → '+q.sab+')');
 ok(q.tarde===q.base&&q.vac===q.base,'y lo que él eligió no descontar (horas sueltas, vacaciones) sigue sin descontarse');
 // v1561 · en el resumen se ve QUÉ DÍAS se descuentan
 const lin=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps[10])); E.solo=1; E.days={'2026-11':{7:{mot:'falta'},14:{mot:'falta'},21:{mot:'falta'},28:{mot:'falta'}}}; const R=window.__pla.calc(E,'2026-11',P.cfg); return R.faltaTxt; });
 ok(/sábados 7, 14, 21 y 28 · 4 días/.test(lin),'el descuento dice qué días: '+lin);
 // v1562 · cada fecha con «No vino» muestra cuánto se descuenta, y el detalle del resumen lista día por día con monto
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[10]; E.solo=1; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days['2026-11']={7:{mot:'falta'},14:{mot:'falta'}}; window.__pla.open(); }); await p.waitForTimeout(3000);
 const bd=await p.evaluate(()=>[...document.querySelectorAll('#planilla .pl-motm')].map(x=>x.closest('.pl-r').dataset.d+'='+x.textContent).join(' | '));
 ok(/7=💸 Se descuenta ₲ [\d.]+ \(08:00 h\)/.test(bd)&&/14=/.test(bd),'en la fecha se ve el monto que se descuenta: '+bd);
 await p.evaluate(()=>{ const b=[...document.querySelectorAll('#planilla .pl-msum button')].find(x=>/Visualizar/.test(x.textContent)); if(b) b.click(); }); await p.waitForTimeout(800);
 const sm=await p.evaluate(()=>document.querySelector('#planilla .pl-msum').innerText);
 ok(/• sábado 7 · 08:00 h · ₲ [\d.]+/.test(sm)&&/• sábado 14/.test(sm),'en «Visualizar todo» se listan los días que no trabajó con su monto');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t760 FALLA'); process.exit(1); } })();
