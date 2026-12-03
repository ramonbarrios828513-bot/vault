// v1495 · titular de sucursal guardado como «Papá…» / «Mamá…»: aviso rojo y se corrige en todas de una vez
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); P.cfg.sucs=[{s:'KM7',emp:'NISI FARMA',tit:'Papá Barrios'},{s:'KM8',emp:'NISI FARMA',tit:'Papá'},{s:'KM11',emp:'NISSI FARMA',tit:'Mamá'}]; P.cur.emp=P.emps[0].id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 ok(!!(await p.$('#planilla .pl-titfix')),'aparece el aviso rojo de titular');
 await p.fill('#planilla [data-titpa]','Titular Uno'); await p.fill('#planilla [data-titma]','Titular Dos'); await p.click('#planilla [data-titgo]'); await p.waitForTimeout(1000);
 const t=await p.evaluate(()=>window.__pla.st().cfg.sucs.map(x=>x.s+':'+x.tit).join(',')); ok(t==='KM7:Titular Uno,KM8:Titular Uno,KM11:Titular Dos','se corrige en todas las sucursales '+t);
 ok(!(await p.$('#planilla .pl-titfix')),'el aviso desaparece');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t720'); await b.close(); process.exit(fail?1:0); })();
