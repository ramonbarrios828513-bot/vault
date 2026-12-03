// v1509 · Modo auditoría desconectado: quien estaba en auditoría vuelve a normal con sus días reales; lo de auditoría queda aparte y «Pasar a normal» copia solo los días vacíos
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1200,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const id=await p.evaluate(()=>{ const P=window.__pla.st(); P.cur.mon='2026-11'; const A=P.emps[0]; A.n='AAA Prueba'; A.days=A.days||{}; A.days['2026-11']={'2':{e:'08:00',s:'16:00'},'4':{e:'08:07',s:'23:00'}}; A.aud={'2026-11':1}; A.audSw={'2026-11':{days:{'2':{e:'07:00',s:'15:00'}},con:null}}; P.cur.emp=A.id; window.__pla.save&&window.__pla.save(); window.__pla.open(); return A.id; }); await p.waitForTimeout(1500);
 const st=await p.evaluate((id)=>{ const E=window.__pla.st().emps.find(e=>e.id===id); return [!!E.aud, JSON.stringify(E.days['2026-11']), JSON.stringify(((E.audW||{})['2026-11']||{}).days)].join(' | '); },id);
 ok(st==='false | {"2":{"e":"07:00","s":"15:00"}} | {"2":{"e":"08:00","s":"16:00"},"4":{"e":"08:07","s":"23:00"}}','vuelve a normal con sus días reales y lo de auditoría queda aparte: '+st);
 ok(await p.evaluate(()=>!document.querySelector('#planilla [data-plaudm]')||getComputedStyle(document.querySelector('#planilla [data-plaudm]')).display==='none'),'no hay botón para pasar a auditoría');
 await p.evaluate(()=>document.querySelector('#planilla [data-plmd]').click()); await p.waitForTimeout(400);
 await p.evaluate((id)=>document.querySelector('.pl-mdov [data-mdpass="'+id+'"]').click(),id); await p.waitForTimeout(800);
 const d=await p.evaluate((id)=>JSON.stringify(window.__pla.st().emps.find(e=>e.id===id).days['2026-11']),id);
 ok(d==='{"2":{"e":"07:00","s":"15:00"},"4":{"e":"08:07","s":"23:00"}}','«Pasar a normal» copia solo el día vacío (4) y no pisa el 2: '+d);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
