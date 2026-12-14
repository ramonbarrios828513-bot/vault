// v1678: PAGOS A PAGAR — lo ganado este mes que se paga el mes siguiente (feriado trabajado) va a 🔒 Próximos meses, sin botón de pagar; «Pagado hasta» no pasa de fin de mes; VENCIDOS y la agenda usan la fecha de pago real
const setup=require('./rvlib.js');
(async()=>{ for (const vp of [{width:1366,height:768},{width:360,height:780}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const H=await p.evaluate(()=>{ const d=new Date(), y=d.getFullYear(), m=d.getMonth()+1, p=n=>String(n).padStart(2,'0'); const ny=m===12?y+1:y, nm=m===12?1:m+1; return {hoy:y+'-'+p(m)+'-'+p(d.getDate()), fer:y+'-'+p(m)+'-08', sal:ny+'-'+p(nm)+'-10', ult:y+'-'+p(m)+'-'+p(new Date(y,m,0).getDate())}; });
 await p.evaluate((H)=>{ const T=window.__tes.st(); T.ag=[{id:'fe',f:H.fer,con:'Feriado trabajado (pago doble): Virgen de Caacupé',tipo:'Personal',m:1826400},{id:'s1',f:H.sal,con:'SALARIO TOTAL - Local 1 KM7',tipo:'Sueldos',m:25e6},{id:'mu',f:H.fer,con:'Patente municipal',tipo:'Impuestos',m:500000},{id:'m2',f:H.fer.slice(0,8)+'01',con:'Patente municipal',tipo:'Impuestos',m:500000}]; T.cos=[]; },H);
 chk(await p.evaluate(()=>window.__ppPf(window.__tes.st().ag[0]))===H.sal,'feriado se paga el día de sueldos del mes que viene');
 await p.evaluate(()=>{ window.__tes.open(); window.__tes.ui.tab='ppag'; window.__tes.draw(); }); await p.waitForTimeout(500); await p.evaluate(()=>document.querySelectorAll('.ask-ov').forEach(o=>o.remove()));
 chk(!(await p.$('[data-pp="pag"][data-id="ag:fe"]')),'feriado SIN botón pagar'); chk(!(await p.$('[data-pp="pag"][data-id="ag:s1"]')),'salario del mes que viene SIN botón pagar'); chk(!!(await p.$('[data-pp="hasta"]')),'municipal de este mes SÍ se puede pagar');
 await p.click('[data-pp="fut"]'); await p.waitForTimeout(300); const t=await p.evaluate(()=>document.querySelector('#tesoreria').innerText); chk(/Próximos meses/.test(t)&&/ganado el 08\//.test(t)&&/Se paga desde el 01\//.test(t),'sección 🔒 con ganado el');
 await p.click('[data-pp="hasta"]'); await p.waitForTimeout(300); await p.fill('.ico-ov:last-of-type [data-k="h"]',H.sal); await p.click('.ico-ov:last-of-type [data-tx="ok"]'); await p.waitForTimeout(300); chk(/Solo se puede hasta/.test(await p.evaluate(()=>(document.querySelector('#txErr')||{}).textContent||'')),'pagado hasta no pasa del mes'); await p.click('.ico-ov:last-of-type [data-tx="x"]');
 chk(await p.evaluate(()=>!window.__tes.st().ag.find(x=>x.id==='fe').pag),'feriado sigue pendiente');
 const venc=await p.evaluate(()=>{ window.__tes.ui.tab='venc'; window.__tes.draw(); return document.querySelector('#tesoreria').innerText; }); chk(!/Feriado trabajado/.test(venc),'VENCIDOS no muestra el feriado');
 const dia=await p.evaluate((h)=>{ window.__agt.open(); window.__agt.ui.day=h; window.__agt.draw(); return document.querySelector('#agenda').innerText; },H.hoy); chk(!/Feriado trabajado/.test(dia),'la agenda de hoy no muestra el feriado');
 chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t827 '+vp.width:'❌ t827 '+vp.width); await b.close(); } })();
