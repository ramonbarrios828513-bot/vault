// v1545 · regla del dueño: FERIADO SIN TOCAR = día normal (no se descuenta y tampoco se paga aparte). Solo si se toca la fila: «no vino» descuenta, «trabajó · cobra aparte» paga, «trabajó · no cobra» no paga
const setup=require('./rvlib.js'); let F=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) F++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 const r=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[0]; E.solo=false; for(let k=0;k<7;k++) E.sch[k]={e:'06:30',s:'15:30',off:k===0};
  const mon='2026-09', fd='28'; const full={}; for(let d=1;d<=30;d++){ const dw=new Date(2026,8,d).getDay(); if(dw===0||String(d)===fd) continue; full[d]={trab:1,e:'06:30',s:'15:30'}; }
  E.con=E.con||{}; E.con[mon]=[]; const C=(dd)=>{ E.days[mon]=Object.assign({},full,dd); const R=window.__pla.calc(E,mon,P.cfg); return {falta:Math.round(R.L.falta||0), fer:(R.ferDet||[]).map(q=>q.n).join(' | '), neto:Math.round(R.neto||0)}; };
  const base=C({[fd]:{trab:1,e:'06:30',s:'15:30'}});
  return {base, sinTocar:C({}), noVino:C({[fd]:{fsel:'fd'}}), cobra:C({[fd]:{trab:1,e:'06:30',s:'15:30',fsel:'fp'}}), noCobra:C({[fd]:{trab:1,e:'06:30',s:'15:30',fsel:'fs'}})}; });
 console.log(JSON.stringify(r));
 ok(r.sinTocar.falta===r.base.falta && r.sinTocar.neto===r.base.neto,'feriado sin tocar: no se descuenta y cobra normal (neto '+r.sinTocar.neto+' = '+r.base.neto+')');
 ok(!r.sinTocar.fer,'feriado sin tocar: no se paga aparte');
 ok(r.noVino.falta>r.base.falta,'«no vino» marcado: se descuenta ('+r.noVino.falta+')');
 ok(/cumpli/i.test(r.cobra.fer),'«trabajó · cobra aparte»: se paga aparte');
 ok(!r.noCobra.fer && r.noCobra.neto===r.base.neto,'«trabajó · no cobra aparte»: día normal');
 // la fila muestra «sin tocar»
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[0]; E.days['2026-09']['28']=undefined; delete E.days['2026-09']['28']; P.cur.emp=E.id; P.cur.mon='2026-09'; window.__pla.open(); }); await p.waitForTimeout(1500);
 const v=await p.evaluate(()=>{ const s=document.querySelector('#planilla .pl-r[data-d="28"] .pl-fsel'); return s?s.value+'|'+s.options[s.selectedIndex].textContent:'sin select'; });
 ok(/^\|— Sin tocar/.test(v),'la fila del feriado sin tocar dice «Sin tocar · día normal»: '+v);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(F) { console.log('t749 FALLA'); process.exit(1); } })();
