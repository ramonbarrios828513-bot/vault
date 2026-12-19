// v1771 · 🏢 Mis empresas → «📤 Pasar Mis empresas al Sistema Grupo Nissi» descarga gn-empresas con nombre, RUC y titular
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:360,height:780}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ const c=window.__tes.st().cfg; c.emp={nom:'EMPRESA UNO',ruc:'1111111',dv:'9',t1:'TITULAR UNO'}; c.emp2={nom:'EMPRESA DOS',ruc:'2222222',dv:'7',t1:'TITULAR DOS'}; });
 await p.evaluate(()=>{ const x=document.createElement('button'); x.dataset.rucb='emps'; document.body.appendChild(x); x.click(); x.remove(); }); await p.waitForTimeout(700);
 ok(!!(await p.$('#fcEmpOv [data-fe="gnexp"]')),'aparece el botón 📤 Pasar Mis empresas al Sistema Grupo Nissi');
 const [dl]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>{ window.confirm=()=>true; document.querySelector('#fcEmpOv [data-fe="gnexp"]').click(); })]);
 const J=JSON.parse(require('fs').readFileSync(await dl.path(),'utf8'));
 ok(J.formato==='gn-empresas' && J.emps.length===2,'archivo gn-empresas con 2 empresas');
 ok(J.emps[0].n==='EMPRESA UNO' && /^1111111-9$/.test(J.emps[0].ruc) && J.emps[0].tit==='TITULAR UNO','nombre, RUC con dígito y titular');
 ok(!errs.length,'sin errores '+errs.join(' | ')); await b.close(); }
 console.log(fail?('FALLAS: '+fail):'TODO OK'); process.exit(fail?1:0); })();
