// v1508 · «🔍 ¿Normal o auditoría?»: lista de funcionarios con el modo actual y los días cargados en cada modo
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1200,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); P.cur.mon='2026-11'; const A=P.emps[0], B=P.emps[1]; A.n='AAA Prueba'; B.n='BBB Prueba'; A.days=A.days||{}; A.days['2026-11']={'2':{e:'08:00',s:'16:00'},'3':{e:'08:00',s:'16:00'}}; A.aud={'2026-11':1}; A.audSw={'2026-11':{days:{'2':{e:'07:00',s:'15:00'}},con:null}}; B.days=B.days||{}; B.days['2026-11']={'2':{e:'08:00'}}; delete B.aud; B.audW={'2026-11':{days:{'5':{e:'09:00'},'6':{s:'17:00'},'7':{e:'10:00'}}}}; P.cur.emp=A.id; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelector('#planilla [data-plmd]').click()); await p.waitForTimeout(500);
 const t=await p.evaluate(()=>[...document.querySelectorAll('.pl-mdov tr')].map(r=>r.innerText.replace(/\s+/g,' ').trim()).filter(x=>/Prueba/.test(x)).join(' / '));
 ok(/AAA Prueba .*AUDITORÍA 1 2/.test(t)&&/BBB Prueba .*Normal 1 3/.test(t),'muestra modo y días en normal / auditoría: '+t);
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); console.log(fail?'FALLÓ':'TODO OK'); process.exit(fail?1:0); })();
