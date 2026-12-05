// v1548 · regla del dueño: en «📋 Lista de todos», un clic en el nombre cierra la lista y lleva directo a las fechas de ese funcionario para cargar
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(1200);
 await p.evaluate(()=>document.querySelector('[data-plg="lst"]').click()); await p.waitForTimeout(1000);
 const id=await p.evaluate(()=>{ const t=[...document.querySelectorAll('#planilla .pl-lst tbody tr[data-plid]')]; return t[2]&&t[2].dataset.plid; }); ok(!!id,'la lista muestra a los funcionarios');
 await p.click('#planilla .pl-lst tbody tr[data-plid="'+id+'"] td:nth-child(2)'); await p.waitForTimeout(1500);
 const r=await p.evaluate(id=>{ const P=window.__pla.st(), tb=document.querySelector('#planilla .pl-tb'), rc=tb&&tb.getBoundingClientRect(); return {emp:P.cur.emp===id, lst:!!document.querySelector('#planilla .pl-lst'), top:rc?Math.round(rc.top):null, rows:document.querySelectorAll('#planilla .pl-tb > .pl-r[data-d]').length}; },id);
 ok(r.emp,'quedó elegido ese funcionario'); ok(!r.lst,'la lista se cierra'); ok(r.rows>27&&r.top!==null&&r.top<500,'las fechas quedan a la vista para cargar (arriba en '+r.top+' px, '+r.rows+' fechas)');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t752 FALLA'); process.exit(1); } })();
