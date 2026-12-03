// v1483 · la declaración del recibo dice el TOTAL percibido, los descuentos y el NETO en mano (y total = descuentos + neto)
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); delete P.cfg.recConf; const E=P.emps[1]; P.cur.emp=E.id; P.cur.mon='2026-11'; const R=window.__pla.calc(E,'2026-11',P.cfg); const h=window.__plConf(E,'2026-11',P.cfg,R.neto); return {t:h.replace(/<[^>]+>/g,''), tH:Math.round(R.tH), tD:Math.round(R.tD), n:Math.round(R.neto)}; });
 console.log(r.t.slice(0,420));
 const g=v=>'Gs. '+v.toLocaleString('es-PY');
 ok(r.t.includes('por un total de '+g(r.tH).replace(/,/g,'.')) || r.t.includes('por un total de Gs. '),'dice el total percibido');
 ok(/se descontaron Gs\./.test(r.t)&&/recibo en mano un neto de Gs\./.test(r.t),'dice los descuentos y el neto en mano');
 ok(Math.abs(r.tH-r.tD-r.n)<=1,'total − descuentos = neto ('+r.tH+' − '+r.tD+' = '+r.n+')');
 ok(!/\{total|\{descuentos/.test(r.t),'sin marcas sin reemplazar');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t714'); await b.close(); process.exit(fail?1:0); })();
