// v1470 · Planilla: los avisos son solo del funcionario que estás cargando; los desvinculados nunca aparecen
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const A=P.emps.find(e=>/ENRIQUETA/i.test(e.n))||P.emps[0]; const B=P.emps.find(e=>e!==A); B.tipo='hib'; B.estado='DE BAJA'; const C2=P.emps.find(e=>e!==A&&e!==B); if(C2) C2.tipo='hib'; P.cur.emp=A.id; P.cur.mon='2026-11'; window.__pla.open(); });
 await p.waitForTimeout(1000);
 const t=await p.evaluate(()=>{ const w=document.querySelector('#planilla .pl-nohib'); return w?w.innerText:''; });
 ok(!/Revisar turno definido de/.test(t),'en la planilla de Enriqueta no aparecen avisos de otros funcionarios ('+(t||'sin aviso')+')');
 await p.evaluate(()=>{ const P=window.__pla.st(); const C2=P.emps.find(e=>e.tipo==='hib'&&!/BAJA/.test(e.estado||'')); if(C2){ P.cur.emp=C2.id; window.__pla.open(); } });
 await p.waitForTimeout(800); const t2=await p.evaluate(()=>{ const w=document.querySelector('#planilla .pl-nohib'); return w?w.innerText:''; }); const nm=await p.evaluate(()=>{ const P=window.__pla.st(); return P.emps.find(e=>e.id===P.cur.emp).n; });
 ok(t2.indexOf(nm)>=0,'el aviso aparece solo en la planilla del funcionario que lo tiene, con su nombre ('+nm+')');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
