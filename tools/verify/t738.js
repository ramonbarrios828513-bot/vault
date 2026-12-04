// v1528 · tarde-noche: la base solo con lo trabajado dentro del turno; lo que usó de su turno para descansar se descuenta; la mañana se paga como extra y no compensa
const setup=require('./rvlib.js');
(async()=>{ const {b,p,errs}=await setup({vp:{width:1093,height:560},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; E.solo=false; E.opt=Object.assign({},E.opt||{},{ext:false}); E.sch={}; for(let k=1;k<=6;k++) E.sch[k]={e:'15:00',s:'23:00'}; E.sch[0]={off:true}; const D=E.days=E.days||{}; const M=D['2026-11']={}; for(let d=1;d<=30;d++){ if(new Date(2026,10,d).getDay()===0) continue; M[d]={e:'06:30',sd:'12:00',vd:'13:00',s:'23:00'}; } M[30]={e:'06:36',sd:'14:35',vd:'15:35',s:'23:00'}; M[27]={e:'08:00',sd:'16:00',vd:'17:00',s:'23:00'}; const R=window.__pla.calc(E,'2026-11',P.cfg); return {falta:R.falta, exD:R.exD, Lf:Math.round(R.L.falta), LexD:Math.round(R.L.exD), hora:R.hora, txt:R.faltaTxt, neto:R.neto, te:R.turnoEst&&R.turnoEst.dias}; });
 console.log(JSON.stringify(r,null,1));
 const ok=(c,m)=>console.log((c?'✔ ':'✘ ')+m);
 ok(r.falta===95,'falta = 35 + 60 = 95 min ('+r.falta+')');
 // extras: 24 días normales 06:30–15:00 menos 1h corte = 7:30 → 23 días ×450 + día30 (06:36–14:35=479) + día27 (08:00–15:00=420)
 ok(r.exD===23*450+479+420,'extras de la mañana ('+r.exD+')');
 ok(/no compensan/i.test(r.txt),'explica que la mañana no compensa');
 ok(errs.length===0,'sin errores '+errs.join('|'));
 await b.close(); })();
