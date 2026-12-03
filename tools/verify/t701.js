// v1472 · Planilla: mes con 5 domingos (nov-2026) → tarde-noche 25 × 8 h = 200 h; si vino todos los días NO se descuentan las 8 h para 208
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(e=>/ENRIQUETA/i.test(e.n))||P.emps[0]; E.solo=true; E.sch=E.sch||{}; for(let k=0;k<7;k++) E.sch[k]={e:'15:00',s:'23:00',off:k===0}; E.days=E.days||{}; E.days['2026-11']={'8':{e:'07:00',s:'22:00'},'22':{e:'07:00',s:'22:00'}};
  const R1=window.__pla.calc(E,'2026-11',P.cfg); const a={falta:R1.falta, Lf:Math.round(R1.L.falta||0), txt:R1.faltaTxt||''};
  E.days['2026-11']['10']={e:'15:00',s:'19:00'}; const R2=window.__pla.calc(E,'2026-11',P.cfg); a.falta2=R2.falta; a.Lf2=Math.round(R2.L.falta||0);
  return a; });
 console.log(JSON.stringify(r));
 ok(r.Lf===0,'vino todos sus días de 15 a 23 (200 h en un mes de 25 días hábiles): NO se le descuenta nada (falta Gs '+r.Lf+')');
 ok(r.falta2===240&&r.Lf2===Math.round(4*3044000/240),'si un día salió 4 h antes, solo se descuentan esas 4 h (Gs '+r.Lf2+')');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
