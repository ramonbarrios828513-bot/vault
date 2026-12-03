// v1496 · «🏢 Sucursales y patronal»: cada sucursal elige patronal de Mis empresas (pone titular) y muestra sus funcionarios
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 const hasTx=await p.evaluate(()=>{ try { window.__fcEmpPut('e1',{nom:'Empresa Uno',raz:'EMPRESA UNO',t1:'Titular Uno'}); window.__fcEmpPut('e2',{nom:'Empresa Dos',raz:'EMPRESA DOS',t1:'Titular Dos'}); return window.__fcEmps().length>=2; } catch(e){ return String(e); } }); ok(hasTx===true,'cargo dos empresas de prueba '+hasTx);
 await p.evaluate(()=>{ const P=window.__pla.st(); P.cfg.sucs=[{s:'KM7',emp:'X',tit:'Mamá'},{s:'KM11',emp:'X',tit:'Papá'}]; P.cur.emp=P.emps[0].id; P.cur.mon='2026-11'; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(1500);
 await p.evaluate(()=>document.querySelector('#planilla [data-plsp]').click()); await p.waitForTimeout(700);
 const t=await p.evaluate(()=>{ const o=document.querySelector('.pl-spov'); return o?o.innerText:''; }); ok(/KM7/.test(t)&&/KM11/.test(t)&&/Titular Uno/.test(t),'se abre con las sucursales y las empresas');
 await p.selectOption('.pl-spov [data-sppat="0"]',{label:'Empresa Uno · titular Titular Uno'}); await p.waitForTimeout(600);
 await p.selectOption('.pl-spov [data-sppat="1"]',{label:'Empresa Dos · titular Titular Dos'}); await p.waitForTimeout(600);
 const s=await p.evaluate(()=>window.__pla.st().cfg.sucs.slice(0,2).map(x=>x.s+':'+x.tit+':'+x.emp).join(',')); ok(s==='KM7:Titular Uno:EMPRESA UNO,KM11:Titular Dos:EMPRESA DOS','cada sucursal quedó con su patronal '+s);
 await p.screenshot({path:'/tmp/claude-0/sp.png'});
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t721'); await b.close(); process.exit(fail?1:0); })();
