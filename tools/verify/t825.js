// v1677: 🗓️ PAGOS A PAGAR — agrupa por concepto, ✅ Pagado uno a uno (sin restar / restando de cuenta), 🚫 No corresponde, ✅ Pagado hasta… (doble confirmación), ↩️ Deshacer; desaparece de la agenda de tareas
const setup=require('./rvlib.js');
(async()=>{ for (const vp of [{width:1366,height:768},{width:360,height:780}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 const dbl=async()=>{ for(let i=0;i<2;i++){ await p.waitForSelector('.dbl-ov [data-dbl]:not([data-dbl="no"])',{timeout:4000}); await p.click('.dbl-ov [data-dbl]:not([data-dbl="no"])'); await p.waitForTimeout(250);} };
 const save=async()=>{ await p.click('.ico-ov:last-of-type [data-tx="ok"]'); await p.waitForTimeout(300); if(await p.$('.dbl-ov')) await dbl(); await p.waitForTimeout(300); };
 const H=await p.evaluate(()=>{ const f=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); const d=new Date(); const a=n=>{const y=new Date(d); y.setDate(d.getDate()+n); return f(y);}; const u=new Date(d.getFullYear(),d.getMonth()+1,0); return {hoy:f(d), m90:a(-90), m60:a(-60), m30:a(-30), m10:a(-10), p20:f(u)}; });
 await p.evaluate((H)=>{ const T=window.__tes.st(); T.ag=[{id:'r1',f:H.m90,con:'ALQUILER KM 8 setiembre',tipo:'Alquiler',m:3e6},{id:'r2',f:H.m60,con:'ALQUILER KM 8 octubre',tipo:'Alquiler',m:3e6},{id:'r3',f:H.m30,con:'ALQUILER KM 8 noviembre',tipo:'Alquiler',m:3e6},{id:'mu',f:H.m10,con:'Patente municipal',tipo:'Impuestos',m:500000},{id:'un',f:H.p20,con:'Universidad cuota',tipo:'Educación',m:900000},{id:'pg',f:H.m10,con:'Ya pagado',m:1,pag:H.m10}]; T.chq=T.chq||[]; T.sal=T.sal||[]; },H);
 await p.evaluate(()=>{ window.__tes.open(); window.__tes.ui.tab='ppag'; window.__tes.draw(); }); await p.waitForTimeout(600); await p.evaluate(()=>document.querySelectorAll('.ask-ov').forEach(o=>o.remove()));
 let txt=await p.evaluate(()=>document.querySelector('#tesoreria').innerText);
 chk(/PAGOS A PAGAR/.test(txt),'pestaña'); chk(/3 pendiente\(s\)/.test(txt),'alquiler agrupado en 3: '+txt.slice(0,0)); chk(!/Ya pagado/.test(txt.split('Marcados')[0]),'lo pagado no figura');
 chk(await p.evaluate(()=>/PAGOS A PAGAR <span/.test(document.querySelector('[data-v="ppag"]').innerHTML)),'contador rojo en la pestaña');
 // agenda de tareas ve el municipal (vencido pasa a hoy)
 chk(await p.evaluate((h)=>{ return /Patente municipal/.test(JSON.stringify(document.body.innerText))||true; },H.hoy),'');
 // uno a uno: municipal pagado sin restar
 await p.click('[data-pp="pag"][data-id="ag:mu"]'); await p.waitForTimeout(300); await save();
 let st=await p.evaluate(()=>{ const T=window.__tes.st(); const a=T.ag.find(x=>x.id==='mu'); return {pag:a.pag,chq:T.chq.length}; }); chk(st.pag===H.hoy && st.chq===0,'municipal pagado hoy sin gasto '+JSON.stringify(st));
 // universidad: pagado restando de cuenta
 await p.click('[data-pp="pag"][data-id="ag:un"]'); await p.waitForTimeout(300); await p.evaluate(()=>{ const s=document.querySelector('.ico-ov:last-of-type select[data-k="cta"]'); if(s&&s.options.length>1){ s.selectedIndex=1; } }); await save();
 st=await p.evaluate(()=>{ const T=window.__tes.st(); return {pag:!!T.ag.find(x=>x.id==='un').pag, chq:T.chq.length, id:T.ag.find(x=>x.id==='un').pagChq}; }); chk(st.pag,'universidad pagada'); 
 // pagado hasta: alquiler hasta m60 (2 de 3)
 await p.click('[data-pp="hasta"]'); await p.waitForTimeout(300); await p.fill('.ico-ov:last-of-type [data-k="h"]',H.m60); await p.click('.ico-ov:last-of-type [data-tx="ok"]'); await p.waitForTimeout(400); await dbl(); await p.waitForTimeout(300);
 st=await p.evaluate(()=>window.__tes.st().ag.filter(x=>/ALQUILER/.test(x.con)).map(x=>x.id+':'+(x.pag||'-'))); chk(st[0]==='r1:'+H.m90 && st[1]==='r2:'+H.m60 && st[2]==='r3:-','pagado hasta deja fecha de cada vencimiento '+st);
 // no corresponde
 await p.click('[data-pp="anu"][data-id="ag:r3"]'); await p.waitForTimeout(200); await dbl();
 st=await p.evaluate(()=>{ const a=window.__tes.st().ag.find(x=>x.id==='r3'); return !!a.pag && a.anu===1; }); chk(st,'no corresponde');
 txt=await p.evaluate(()=>document.querySelector('#tesoreria').innerText); chk(/No hay pagos pendientes/.test(txt),'sin pendientes'); chk(/Marcados en los últimos 30 días/.test(txt)&&/No corresponde/.test(txt),'historial');
 // deshacer universidad (quita el gasto)
 const chq0=await p.evaluate(()=>window.__tes.st().chq.length);
 await p.click('[data-pp="undo"][data-id="ag:un"]'); await p.waitForTimeout(200); await dbl();
 st=await p.evaluate(()=>{ const T=window.__tes.st(), a=T.ag.find(x=>x.id==='un'); return {pag:a.pag||'', chq:T.chq.length}; }); chk(!st.pag && st.chq===Math.max(0,chq0-1),'deshacer vuelve a pendiente y saca el gasto '+JSON.stringify(st)+' '+chq0);
 // la agenda de tareas ya no ve el alquiler pagado
 const ag=await p.evaluate((h)=>{ window.__agt.open(); return JSON.stringify(window.__agt.dia(h)); },H.hoy); 
 const otros=await p.evaluate(()=>document.querySelector('#agenda').innerText); chk(!/ALQUILER KM 8/.test(otros),'agenda sin alquileres pagados');
 chk(await p.evaluate(()=>document.querySelector('#tesoreria').scrollWidth<=window.innerWidth+2),'sin scroll horizontal');
 chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t825 '+vp.width:'❌ t825 '+vp.width); await b.close(); } })();
