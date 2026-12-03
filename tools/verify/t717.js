// v1486 · tocar un concepto (ej. Compra a crédito): la pantalla queda en la fila nueva con el cursor en Monto; tocarlo de nuevo sin monto no duplica
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[2]; E.con=E.con||{}; E.con['2026-11']=[]; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 const idx=await p.evaluate(()=>{ const bs=[...document.querySelectorAll('#planilla [data-plcat]')]; const b=bs.find(x=>/Compra a cr/i.test(x.textContent))||bs[0]; b.scrollIntoView({block:'center'}); return b.dataset.plcat; });
 await p.waitForTimeout(300);
 const st=async()=>p.evaluate(()=>{ const P=window.__pla.st(),E=P.emps.find(e=>e.id===P.cur.emp); const a=document.activeElement; const r=a&&a.getBoundingClientRect(); return {n:(E.con['2026-11']||[]).length, foc:a&&a.dataset?a.dataset.cn:'', vis:r?(r.top>0&&r.bottom<innerHeight):false}; });
 await p.click('#planilla [data-plcat="'+idx+'"]'); await p.waitForTimeout(800);
 let s1=await st(); ok(s1.n===1&&/^0:m$/.test(s1.foc)&&s1.vis,'agrega la fila y el cursor queda en su Monto, a la vista '+JSON.stringify(s1));
 await p.evaluate((i)=>{ const b=document.querySelector('#planilla [data-plcat="'+i+'"]'); b.scrollIntoView({block:'center'}); },idx); await p.click('#planilla [data-plcat="'+idx+'"]'); await p.waitForTimeout(800);
 let s2=await st(); ok(s2.n===1&&s2.foc==='0:m'&&s2.vis,'tocarlo otra vez sin monto no duplica: te lleva a la misma fila '+JSON.stringify(s2));
 await p.evaluate(()=>document.querySelector('#planilla .pl-tb > .pl-r[data-d="20"]').scrollIntoView({block:'center'})); await p.waitForTimeout(300); await p.click('#planilla .pl-tb > .pl-r[data-d="20"] input[data-k="e"]'); await p.waitForTimeout(200);
 await p.evaluate((i)=>{ document.querySelector('#planilla [data-plcat="'+i+'"]').scrollIntoView({block:'center'}); },idx); await p.waitForTimeout(200); await p.click('#planilla [data-plcat="'+idx+'"]'); await p.waitForTimeout(2600);
 const s3=await st(); ok(/:m$/.test(s3.foc)&&s3.vis,'tocar una fecha y enseguida un concepto: queda en el concepto, no vuelve a la fecha '+JSON.stringify(s3));
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t717'); await b.close(); process.exit(fail?1:0); })();
