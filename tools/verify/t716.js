// v1485 · el descuento «Días sin marcar y sin motivo» dice qué días son (para encontrarlos y corregirlos)
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[2]; E.solo=false; for(let k=0;k<7;k++) E.sch[k]={e:'15:00',s:'23:00',off:k===0}; const D={}; for(let d=1;d<=30;d++){ const dw=new Date(2026,10,d).getDay(); if(dw===0||d===12||d===25) continue; D[d]={e:'15:00',s:'23:00'}; } E.days=E.days||{}; E.days['2026-11']=D; const R=window.__pla.calc(E,'2026-11',P.cfg); return {txt:R.faltaTxt||'', det:JSON.stringify(R.faltaDet||[])}; });
 console.log(r.txt);
 ok(/d[ií]as sin marcar y sin motivo \(días 12, 25\)/i.test(r.txt),'dice qué días están sin marcar (12 y 25)');
 const r2=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[2]; for(let d=1;d<=30;d++){ const dw=new Date(2026,10,d).getDay(); if(dw===0) continue; E.days['2026-11'][d]={e:'15:00',s:'23:00'}; } const R=window.__pla.calc(E,'2026-11',P.cfg); return {f:Math.round(R.L.falta||0), txt:R.faltaTxt||''}; });
 ok(r2.f===0,'mes de 5 domingos con todos sus días trabajados: no se descuenta nada ('+r2.f+')');
 const r3=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[2]; E.valDom=200000; const D={}; for(let d=1;d<=30;d++){ const dw=new Date(2026,10,d).getDay(); if(dw===0){ if([1,15,29].includes(d)) D[d]={trab:1,e:'15:00',s:'23:00'}; continue; } if(d===25) continue; D[d]={e:'15:00',s:'23:00'}; } E.days['2026-11']=D; const R=window.__pla.calc(E,'2026-11',P.cfg); return {fh:Math.round((R.falta||0)/60*100)/100, f:Math.round(R.L.falta||0), txt:R.faltaTxt||''}; });
 console.log(JSON.stringify(r3));
 ok(r3.fh===8 && Math.abs(r3.f-101467)<=2,'como Catalina: faltó solo el 25 → se descuenta 1 día (8 h = ₲ 101.467), no 2');
 const r4=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[2]; E.solo=true; const D={}; [1,15,29].forEach(d=>D[d]={trab:1,e:'15:00',s:'23:00'}); D[25]={mot:'psg'}; E.days['2026-11']=D; const R=window.__pla.calc(E,'2026-11',P.cfg); return {fh:Math.round((R.falta||0)/60*100)/100, txt:R.faltaTxt||''}; });
 console.log(JSON.stringify(r4));
 ok(r4.fh===8,'modo sin cargar fechas prendido (como Catalina): solo el día 25 → 8 h, no 16');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t716'); await b.close(); process.exit(fail?1:0); })();
