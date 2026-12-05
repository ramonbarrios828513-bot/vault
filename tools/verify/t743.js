// v1534 · Enter desde la salida del sábado → para en el desplegable del domingo libre (no en un casillero bloqueado) → Enter → entrada del lunes; varios Enter seguidos no traban
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:620},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={}; E.sch={0:{off:true}}; for(let k=1;k<=6;k++) E.sch[k]={e:'08:00',s:'17:00'}; delete E.turDesde; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000);
 const f=()=>p.evaluate(()=>{ const a=document.activeElement; return (a.tagName==='SELECT'?'sel':a.dataset.k)+'@'+(a.closest('.pl-r')||{dataset:{}}).dataset.d; });
 const dom=await p.evaluate(()=>{ const r=[...document.querySelectorAll('#planilla .pl-tb > .pl-r.pl-lk[data-esp="dom"]')].find(x=>+x.dataset.d>1); return r&&r.dataset.d; }); ok(!!dom,'hay domingo libre ('+dom+')');
 const sat=String(+dom-1), mon=String(+dom+1);
 /* v1546: la fila necesita entrada y salida (fila incompleta no deja pasar) */ await p.evaluate(sat=>{ const P=window.__pla.st(); const E=P.emps.find(e=>e.id===P.cur.emp); E.days['2026-11'][sat]={e:'08:00'}; window.__pla.open(); },sat); await p.waitForTimeout(1200); await p.focus('#planilla .pl-r[data-d="'+sat+'"] input[data-k="s"]'); await p.keyboard.type('1700'); await p.waitForTimeout(300); await p.keyboard.press('Enter'); await p.waitForTimeout(500);
 ok(await f()==='sel@'+dom,'Enter en la salida del sábado → desplegable del domingo ('+await f()+')');
 await p.keyboard.press('Enter'); await p.waitForTimeout(500);
 ok(await f()==='e@'+mon,'Enter → entrada del lunes ('+await f()+')');
 await p.focus('#planilla .pl-r[data-d="'+sat+'"] input[data-k="s"]'); for (let i=0;i<6;i++){ await p.keyboard.press('Enter'); await p.waitForTimeout(60); } await p.waitForTimeout(2600);
 const y1=await p.evaluate(()=>document.getElementById('planilla').scrollTop); await p.waitForTimeout(600); const y2=await p.evaluate(()=>document.getElementById('planilla').scrollTop);
 ok(Math.abs(y1-y2)<3,'después de 6 Enter seguidos la pantalla queda quieta ('+y1+'→'+y2+'), cursor '+await f());
 ok(errs.length===0,'sin errores '+errs.join('|')); console.log(fail?'HAY FALLAS':'TODO OK'); await b.close(); process.exit(fail?1:0); })();
