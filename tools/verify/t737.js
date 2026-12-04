// v1526 · Domingo con «Trabajó» y sin horas = 15 h cumplidas (cobra el domingo entero); con entrada y salida cobra proporcional
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1200,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const P=window.__pla.st(), E=P.emps[3]; E.valDom=200000; delete E.solo; E.days=E.days||{}; const calc=(dd)=>{ E.days['2026-11']=dd; return window.__pla.calc(E,'2026-11',P.cfg); };
  const pick=R=>Math.round((R.L&&R.L.dom)||0);
  const a=pick(calc({'1':{trab:1}})), c=pick(calc({'1':{trab:1,e:'07:00',s:'14:30'}})), z=pick(calc({}));
  return [a,c,z].join(','); });
 console.log(r); const [a,c,z]=r.split(',').map(Number);
 ok(a===200000,'«Trabajó» sin horas: cobra 200.000 ('+a+')'); ok(c>0&&c<200000,'con 7:30 h cargadas: proporcional ('+c+')'); ok(z===0,'sin marcar: 0');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
