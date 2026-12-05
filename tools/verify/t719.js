// v1493 · al poner «no vino» (motivo) en un día, esa fila no se achica: la fecha de abajo no sube debajo del mouse
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[2]; E.solo=true; E.days=E.days||{}; E.days['2026-11']={}; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelector('#planilla .pl-tb > .pl-r[data-d="25"]').scrollIntoView({block:'center'})); await p.waitForTimeout(400);
 const top26=()=>p.evaluate(()=>Math.round(document.querySelector('#planilla .pl-tb > .pl-r[data-d="26"]').getBoundingClientRect().top));
 const t0=await top26(); const sel=p.locator('#planilla .pl-tb > .pl-r[data-d="25"] select.pl-st'); await sel.click(); await p.keyboard.press('Escape'); await sel.selectOption('falta'); await p.waitForTimeout(1800);
 const t1=await top26(); ok(t1>=t0-8,'la fecha 26 no sube debajo del mouse al marcar el 25 ('+t0+' → '+t1+')');
 ok(await p.evaluate(()=>{ const P=window.__pla.st(),E=P.emps.find(e=>e.id===P.cur.emp); return !!(E.days['2026-11']['25']||{}).mot; }),'el 25 quedó con su motivo');
 await p.evaluate(()=>{ const P=window.__pla.st(),E=P.emps.find(e=>e.id===P.cur.emp); E.days['2026-11']['26']={trab:1,e:'15:00'}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 const rad=await p.evaluate(()=>{ const x=document.querySelector('#planilla .pl-monbig'); return x?x.textContent:''; /* v1515: el radar va cerrado; se lee el contenido igual */ }); console.log(rad.replace(/\s+/g,' ').slice(0,300)); ok(/Radar/.test(rad)&&/Día 26: solo entrada 15:00/.test(rad),'el radar avisa el día 26 con solo entrada');
 await p.click('#planilla [data-plrad="26"]'); await p.waitForTimeout(1200); ok(await p.evaluate(()=>{ const r=document.querySelector('#planilla .pl-tb > .pl-r[data-d="26"]').getBoundingClientRect(); return r.top<innerHeight&&r.bottom>0; }),'tocar el aviso lleva a la fila del 26');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t719'); await b.close(); process.exit(fail?1:0); })();
