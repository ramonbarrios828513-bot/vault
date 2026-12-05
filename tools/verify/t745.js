// v1537/v1544 · después de guardar firme, cambiar la salida marca el casillero y la fecha dice «Salida editada (antes 17:00)»
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={2:{e:'08:00',s:'17:00'},3:{e:'08:00',s:'17:00'}}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000);
 await p.evaluate(()=>document.querySelector('[data-plseal="save"]').click()); await p.waitForTimeout(1200);
 const lk=await p.evaluate(()=>({dis:document.querySelector('#planilla .pl-tb > .pl-r[data-d="2"] input[data-k="s"]').disabled, btn:!!document.querySelector('[data-plseal="edit"]')})); ok(lk.dis,'después de guardar firme la salida queda bloqueada'); ok(lk.btn,'aparece ✏️ Editar (con clave) al lado');
 await p.evaluate(()=>document.querySelector('[data-plseal="edit"]').click()); await p.waitForTimeout(400); ok(await p.evaluate(()=>!!document.querySelector('#pkE')),'Editar pide la clave'); await p.evaluate(()=>{ document.querySelector('.ico-ov [data-pk="x"]').click(); const P=window.__pla.st(); (window.__plSEd=window.__plSEd||{})[P.cur.emp+'|'+P.cur.mon]=1; window.__pla.open(); }); await p.waitForTimeout(1500);
 ok(!(await p.evaluate(()=>document.querySelector('#planilla .pl-tb > .pl-r[data-d="2"] input[data-k="s"]').disabled)),'con la clave aceptada se puede editar');
 const sel='#planilla .pl-tb > .pl-r[data-d="2"] input[data-k="s"]';
 await p.evaluate((s)=>document.querySelector(s).scrollIntoView({block:'center'}),sel); await p.focus(sel); await p.keyboard.press('Control+A'); await p.keyboard.type('1830'); await p.keyboard.press('Enter'); await p.waitForTimeout(1800);
 const r=await p.evaluate(()=>{ const row=document.querySelector('#planilla .pl-tb > .pl-r[data-d="2"]'); const b=row.querySelector('.pl-edb'); return { b: b&&b.textContent, cls: row.querySelector('input[data-k="s"]').classList.contains('pl-edited'), other: !!document.querySelector('#planilla .pl-tb > .pl-r[data-d="3"] .pl-edb') }; });
 ok(r.b && /Salida editada/.test(r.b),'la fecha dice: '+r.b); ok(r.cls,'el casillero de salida queda en otro color'); ok(!r.other,'el día 3 (sin cambios) no se marca');
 ok(errs.length===0,'sin errores '+errs.join('|')); console.log(fail?'HAY FALLAS':'TODO OK'); await b.close(); process.exit(fail?1:0); })();
