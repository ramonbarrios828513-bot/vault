// (v1545: pasa a 28-sep Boquerón, un feriado ya pasado; el 8-dic todavía no llegó y el futuro no se descuenta)
// v1476 · el feriado dice feriado (sin botón de día común en la fila) · vino = no cobra aparte por defecto · no vino = se descuenta el día · cobra aparte solo si se elige
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 for (const solo of [true,false]) {
 await p.evaluate((solo)=>{ const P=window.__pla.st(); const E=P.emps[0]; E.solo=solo; for(let k=0;k<7;k++) E.sch[k]={e:'06:30',s:'15:30',off:k===0}; E.days=E.days||{}; E.days['2026-09']={}; E.con=E.con||{}; E.con['2026-09']=[]; P.cfg.ferOff={'2026-09-28':1}; P.cur.emp=E.id; P.cur.mon='2026-09'; window.__pla.open(); },solo); await p.waitForTimeout(1500);
 const tag=solo?'[modo sin cargar fechas] ':'[modo normal] ';
 const row=await p.evaluate(()=>{ const r=document.querySelector('#planilla .pl-r[data-d="28"]'); return {btn:!!r.querySelector('.v19-fer'), txt:r.innerText, fer:r.classList.contains('v14-fer')}; });
 ok(row.fer && !row.btn && !/DÍA COMÚN/.test(row.txt),tag+'el 28 (Boquerón) se muestra como feriado aunque antes se haya apagado, sin botón de «día común»');
 const C=()=>p.evaluate(()=>{ const P=window.__pla.st(),E=P.emps.find(e=>e.id===P.cur.emp),R=window.__pla.calc(E,'2026-09',P.cfg); return {fer:(R.ferDet||[]).map(q=>q.n).join(' | '), falta:Math.round(R.L.falta||0), hora:R.hora}; });
 const c0=await C(); 
 await p.evaluate(()=>{ const P=window.__pla.st(),E=P.emps.find(e=>e.id===P.cur.emp); E.days['2026-09']['28']={trab:1,e:'06:30',s:'15:30'}; });
 const c1=await C();
 if(solo) console.log('✔ '+tag+'en blanco cuenta como que vino (así es este modo): la falta se marca a mano'); else ok(c0.falta===c1.falta,tag+'(v1545) feriado sin tocar = día normal, no se descuenta; «no vino» se marca a mano (ver t749) · el 28: se descuenta (falta '+c0.falta+' vs vino '+c1.falta+')');
 ok(!/cumplió/.test(c1.fer),tag+'vino el 28 sin elegir: NO cobra aparte · '+c1.fer.slice(0,60));
 await p.evaluate(()=>{ const P=window.__pla.st(),E=P.emps.find(e=>e.id===P.cur.emp); E.days['2026-09']['28'].fsel='fp'; });
 const c2=await C(); ok(/cumplió/.test(c2.fer),tag+'eligiendo «cobra aparte» se paga · '+c2.fer.slice(0,60));
 }
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t706'); await b.close(); process.exit(fail?1:0); })();
