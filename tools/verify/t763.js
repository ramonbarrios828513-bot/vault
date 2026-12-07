// v1565 · pedido del dueño: «al actualizar volvió a Enriqueta» — al abrir o actualizar, la planilla vuelve al funcionario donde lo dejaste aunque los funcionarios tarden en cargar, y un toque mientras cargan no guarda al primero de la lista
const setup=require('./rvlib2.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 const r=await p.evaluate(async()=>{ window.__plKeepOff=false; const P=window.__pla.st(); const B=P.emps[10], F=P.emps[0]; localStorage.setItem('pl-mine',JSON.stringify({emp:B.id,mon:'2026-11',t:Date.now()})); window.__plKeepDone=0;
  // 1) todavía sin la lista completa (Blanca no está): no se da por hecho y no se pisa lo guardado
  const saved=P.emps.splice(10,1); P.cur.emp=F.id; P.cur.mon='2026-11'; window.__pla.open(); await new Promise(r=>setTimeout(r,1200));
  const m1=JSON.parse(localStorage.getItem('pl-mine')).emp, d1=!!window.__plKeepDone;
  // 2) llegan los funcionarios: vuelve a Blanca
  P.emps.splice(10,0,saved[0]); window.__pla.open(); await new Promise(r=>setTimeout(r,1500));
  return { m1:m1===B.id, d1, cur:P.cur.emp===B.id, n:(P.emps.find(x=>x.id===P.cur.emp)||{}).n }; });
 ok(r.m1&&!r.d1,'mientras cargan los funcionarios, no se pisa «donde lo dejaste»');
 ok(r.cur,'cuando llegan, vuelve al funcionario donde lo dejaste: '+r.n);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t763 FALLA'); process.exit(1); } })();
