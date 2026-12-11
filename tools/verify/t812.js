// v1652: aguinaldo igual para todos (salario base ₲ 3.044.000), recibo individual y 💵 PAGADO por funcionario (quitar pide clave)
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const yes=async()=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'e1',cod:'F001',n:'FUNC 1',sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{},con:{},proc:{}},{id:'e2',cod:'F002',n:'FUNC 2',sal:3044000,suc:'KM7',mod:'ips',ing:'2026-07-01',opt:{},days:{},con:{},proc:{}}]; delete P.cfg.aguiModo; delete P.cfg.aguiMonto; P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 await p.evaluate(()=>document.querySelector('#planilla [data-plj="agui"]').click()); await p.waitForTimeout(500);
 const rows=await p.evaluate(()=>[...document.querySelectorAll('.ico-ov .pl-rt tbody tr')].map(t=>t.innerText.replace(/\s+/g,' ')));
 chk(rows.length===2&&/3\.044\.000/.test(rows[0])&&/1\.522\.000/.test(rows[1])&&/\b6\b/.test(rows[1]),'proporcional por ingreso '+JSON.stringify(rows));
 await p.click('.ico-ov [data-ag="r1"][data-id="e2"]'); await p.waitForTimeout(1200); const h=await p.evaluate(()=>window.__docs.join('')); chk(/RECIBO DE AGUINALDO/.test(h)&&/FUNC 2/.test(h)&&!/FUNC 1/.test(h)&&/1\.522\.000/.test(h)&&/ingresó el 01\/07\/2026/.test(h),'recibo individual');
 await p.click('.ico-ov [data-ag="pg"][data-id="e1"]'); await yes(); await yes(); await p.waitForTimeout(500);
 const r2=await p.evaluate(()=>({pg:window.__pla.st().emps[0].aguiPg, t:[...document.querySelectorAll('.ico-ov .pl-rt tbody tr')][0].innerText}));
 chk(r2.pg&&r2.pg['2026']&&r2.pg['2026'].m===3044000&&/PAGADO/.test(r2.t),'marca pagado '+JSON.stringify(r2));
 chk(/pagados 1 de 2/.test(await p.evaluate(()=>document.querySelector('.ico-ov .pl-rt tfoot').innerText)),'total pagados');
 await p.click('.ico-ov [data-ag="unpg"][data-id="e1"]'); await p.waitForTimeout(400); chk(!!(await p.$('#pkE'))||!!(await p.$('#pkC')),'quitar pide clave');
 await p.evaluate(()=>{ const i=document.querySelector('.ico-ov [data-agi="e1"]'); }); await p.fill('.ico-ov [data-agi="e2"]','2026-09-15'); await p.dispatchEvent('.ico-ov [data-agi="e2"]','change'); await p.waitForTimeout(500); const r3=await p.evaluate(()=>({ing:window.__pla.st().emps[1].ing, t:[...document.querySelectorAll('.ico-ov .pl-rt tbody tr')][1].innerText})); chk(r3.ing==='2026-09-15'&&/3,53/.test(r3.t)&&/896\.289/.test(r3.t),'editar ingreso recalcula '+JSON.stringify(r3));
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
