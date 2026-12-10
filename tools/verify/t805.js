// v1647: procesado → imprimir recibo → 💵 Pagar → PAGADO 🔒 bloqueado; «✏️ Editar» pide clave + motivo, queda registrado; el recibo nuevo dice a cuál reemplaza
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const yes=async(txt)=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); if(txt!=null) await p.fill('.ask-ov textarea',txt); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(300); };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=2;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:1}}}); P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; P.cfg.ctlPago={[mon]:{KM7:Object.fromEntries(['inv','caja','adel','cred','merma','canje','tarde','proc','gest','csr','cest','crec','fact'].map(k=>[k,{st:'na'}]))}}; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 const row=(id)=>p.evaluate(id=>{ const tr=document.querySelector('#planilla .pl-lst tr[data-plid="'+id+'"]'); return {txt:tr.innerText, pay:!!tr.querySelector('[data-pgm="1"]'), dis:!!tr.querySelector('button[disabled]'), ed:!!tr.querySelector('[data-pged]'), y:tr.classList.contains('pl-rowpg')}; },id);
 let r=await row('e1'); chk(!r.pay&&r.dis&&/primero imprimí el recibo/.test(r.txt),'antes de imprimir: Pagar deshabilitado '+JSON.stringify(r));
 // forzar clic por código igual no paga
 await p.evaluate(()=>{ const x=document.createElement('button'); x.dataset.pgm='1'; x.dataset.id='e1'; document.querySelector('#planilla').appendChild(x); x.click(); x.remove(); }); await p.waitForTimeout(300); chk(!(await p.$('.ask-ov')),'clic forzado no paga');
 await p.click('#planilla .pl-lst [data-plrecl="e1"]'); await p.waitForTimeout(400); await p.click('.ico-ov [data-pa="orig"]'); await p.waitForTimeout(2500); 
 r=await row('e1'); chk(r.pay,'después de imprimir: Pagar habilitado '+JSON.stringify(r));
 await p.click('#planilla .pl-lst [data-pgm="1"][data-id="e1"]'); await yes(); await yes(); await p.waitForTimeout(800);
 r=await row('e1'); chk(r.y&&r.ed&&/PAGADO.*bloqueado/.test(r.txt)&&!/quitar/.test(r.txt),'PAGADO bloqueado con Editar '+JSON.stringify(r));
 // intentar cambiar el sueldo estando pagado → se revierte
 await p.evaluate(()=>{ const E=window.__pla.st().emps[0]; E.sal=4000000; window.__pla.save(); }); await p.waitForTimeout(500);
 chk(await p.evaluate(()=>window.__pla.st().emps[0].sal)===3044000,'cambio sobre lo pagado se revierte');
 // Editar: pide clave
 await p.click('#planilla .pl-lst [data-pged="e1"]'); await p.waitForTimeout(400); chk(!!(await p.$('#pkE')),'Editar pide clave');
 await p.fill('#pkE','malaclave'); await p.click('.ico-ov [data-pk="enc"]'); await p.waitForTimeout(600); chk(/incorrecta/.test(await p.evaluate(()=>document.querySelector('#pkM').textContent)),'clave mala rechazada');
 const pw=await p.evaluate(()=>window.__testPass||''); 
 await p.evaluate(()=>{ document.querySelector('.ico-ov [data-pk="x"]').click(); });
 console.log('pass?',!!pw);
 // con clave buena (si la prueba la conoce) o salteando el diálogo de clave
 await p.evaluate(()=>{ window.__plkOrig=1; });
 const okPw=await p.evaluate(async()=>{ try{ return await ivPassOK('x'); }catch(e){ return 'noacc'; } });
 // abrir de nuevo y simular clave aceptada: reemplazamos ivPassOK no accesible → usamos un editor con PIN
 await p.evaluate(async()=>{ const C=window.__pla.st().cfg; const salt='s1'; const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('plk|'+salt+'|1234')); C.editors=[{n:'ENCARGADO X',code:'ED1',salt:salt,h:Array.from(new Uint8Array(d)).map(x=>x.toString(16).padStart(2,'0')).join('')}]; });
 await p.click('#planilla .pl-lst [data-pged="e1"]'); await p.waitForTimeout(400); await p.fill('#pkC','ED1'); await p.fill('#pkP','1234'); await p.click('.ico-ov [data-pk="ed"]'); await p.waitForTimeout(500);
 // motivo vacío → no habilita
 await yes(''); chk(await p.evaluate(()=>/pg":true/.test(JSON.stringify(window.__pla.st().emps[0].pay))),'sin motivo sigue pagado');
 await p.click('#planilla .pl-lst [data-pged="e1"]'); await p.waitForTimeout(400); await p.fill('#pkC','ED1'); await p.fill('#pkP','1234'); await p.click('.ico-ov [data-pk="ed"]'); await p.waitForTimeout(500);
 await yes('Faltó cargar horas extra del día 12'); await yes(); await yes(); await p.waitForTimeout(800);
 const st=await p.evaluate(()=>{ const P=window.__pla.st(), E=P.emps[0]; return {pay:JSON.stringify(E.pay), log:E.payLog, h:'',hall:JSON.stringify(P.hist||[])}; });
 chk(!/pg":true/.test(st.pay),'quitó el pagado'); chk(st.log&&st.log['2026-11']&&st.log['2026-11'][0].by==='ENCARGADO X'&&/horas extra/.test(st.log['2026-11'][0].mot)&&st.log['2026-11'][0].neto>0,'registro quién/motivo/cuánto '+JSON.stringify(st.log)); chk(/Habilitó para corregir/.test(st.hall)&&/horas extra/.test(st.hall),'historial '+st.hall.slice(-400));
 r=await row('e1'); chk(!r.pay&&/primero imprimí el recibo/.test(r.txt)&&/corregido 1 vez/.test(r.txt),'tras editar: hay que reimprimir; se ve la corrección '+JSON.stringify(r));
 // ahora el sueldo sí se puede cambiar
 await p.evaluate(()=>{ const E=window.__pla.st().emps[0]; E.sal=3500000; window.__pla.save(); }); await p.waitForTimeout(500); chk(await p.evaluate(()=>window.__pla.st().emps[0].sal)===3500000,'habilitado: se puede corregir');
 // reimprimir → recibo dice que reemplaza
 await p.evaluate(async()=>{ window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); }); r=await row('e1'); chk(/guardá firme/.test(r.txt)&&r.dis,'corregido: pide guardar firme antes '+r.txt.slice(-200)); await p.evaluate(async()=>{ const E=window.__pla.st().emps[0]; E.proc['2026-11']={t:Date.now(),by:'x'}; window.__pla.save(); window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); }); r=await row('e1'); chk(/primero imprimí el recibo/.test(r.txt),'guardado firme: falta imprimir');
 await p.evaluate(()=>{ window.__docs=[]; }); await p.click('#planilla .pl-lst [data-plrecl="e1"]'); await p.waitForTimeout(400); const bo=await p.$('.ico-ov [data-pa="orig"]'); if(bo){ await bo.click(); } await p.waitForTimeout(2600);
 const h=await p.evaluate(()=>window.__docs.join('')); chk(/ESTE RECIBO REEMPLAZA/.test(h)&&/horas extra/.test(h)&&/Diferencia/.test(h),'recibo nuevo dice a cuál reemplaza');
 r=await row('e1'); console.log(JSON.stringify(r)); console.log('DBG2',!!bo, await p.evaluate(()=>{const E=window.__pla.st().emps[0]; return JSON.stringify({prT:E.prT,payEd:E.payEd,proc:E.proc,now:Date.now()});}));
 if(r.pay){ await p.click('#planilla .pl-lst [data-pgm="1"][data-id="e1"]'); await p.waitForTimeout(400); const m=await p.evaluate(()=>document.querySelector('.ask-ov .ask-msg').textContent); chk(/ya había cobrado/.test(m)&&/diferencia/i.test(m),'al repagar avisa diferencia: '+m.slice(0,160)); await yes(); await yes(); await yes(); await p.waitForTimeout(800); r=await row('e1'); chk(r.y&&r.ed,'pagado y bloqueado de nuevo'); }
 await p.screenshot({path:'/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/t805.png'});
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
