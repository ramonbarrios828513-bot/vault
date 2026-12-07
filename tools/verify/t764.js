// v1574 · pedido del dueño: el pago del feriado sale de SU salario base (salario ÷ 30), no el 96.635 viejo (del salario de antes de julio); si se escribe a mano, manda lo escrito
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); const E=JSON.parse(JSON.stringify(P.emps.find(x=>/F011/.test(x.cod||'')))); E.valFer=96635; delete E.valFerMan; E.days={}; const a=window.__pla.calc(E,'2026-12',P.cfg).valFerAuto; E.valFerMan=1; const m=window.__pla.calc(E,'2026-12',P.cfg).valFerAuto; return {a,m,sal:E.sal}; });
 ok(r.a===Math.round(r.sal/30),'el feriado vale salario ÷ 30 = '+r.a+' (no 96.635)'); ok(r.m===undefined,'si se escribió a mano, manda lo escrito');
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(x=>/F011/.test(x.cod||'')); E.valFer=96635; delete E.valFerMan; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(3000);
 const v=await p.evaluate(()=>{ const i=document.querySelector('#planilla [data-plcc="valFer"]'); return i?i.value:'(sin campo)'; });
 ok(/101\.467/.test(v),'en «Cómo se calcula», Feriado Gs muestra '+v);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t764 FALLA'); process.exit(1); } })();
