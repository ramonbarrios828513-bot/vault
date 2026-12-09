// v1611: Control para habilitar pagos: botón en planilla y pagos, puntear por sucursal, montos de planilla, impresión, aviso al pagar
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; const mk=(id,n,suc)=>({id,cod:id,n,sal:3044000,suc,mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),modOk:1}}}); P.emps=[mk('F001','UNO PRUEBA','KM7'),mk('F002','DOS PRUEBA','KM11')]; delete P.cfg.ctlPago; P.cur=P.cur||{}; P.cur.emp='F001'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); });
 chk(!!(await p.$('#planilla [data-ctlo]')),'botón en la planilla');
 await p.click('#planilla [data-ctlo]'); await p.waitForTimeout(500);
 let t=await p.evaluate(()=>document.querySelector('.pl-ctlov').innerText); chk(/KM11/.test(t)&&/KM7/.test(t)&&/Llegadas tardías/.test(t)&&/Venta de controlado sin receta/.test(t),'pantalla con sucursales y puntos');
 // puntear todo KM11 (primera pestaña ordenada: KM11 < KM7)
 const su=await p.evaluate(()=>document.querySelector('.pl-ctlov').__proto__&&document.querySelector('.pl-ctlov')._su); 
 for(let i=0;i<13;i++){ await p.evaluate((i)=>{ const bs=[...document.querySelectorAll('.pl-ctlov [data-ctlk][data-v="na"]')]; bs[i].click(); },i); await p.waitForTimeout(60); }
 await p.fill('.pl-ctlov [data-ctlm="caja"]','150000'); await p.dispatchEvent('.pl-ctlov [data-ctlm="caja"]','change'); await p.waitForTimeout(200);
 const st=await p.evaluate((su)=>{ const S=window.__pla.st().cfg.ctlPago['2026-11'][su]; return {n:Object.keys(S).filter(k=>S[k].st).length, m:S.caja&&S.caja.m, f:window.__plCtlFaltan('2026-11',su).length}; },su);
 chk(st.n===13&&st.m===150000&&st.f===0,'guardado '+su+' '+JSON.stringify(st));
 t=await p.evaluate(()=>document.querySelector('.pl-ctlov').innerText); chk(/control completo/.test(t),'mensaje completo');
 // impresión
 const html=await p.evaluate(()=>{ let got=null; const d=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'srcdoc'); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){got=v;},configurable:true}); document.querySelector('.pl-ctlov [data-ctlp="all"]').click(); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',d); return got; });
 chk(html&&/fin de KM11/.test(html)&&/fin de KM7/.test(html)&&/DOS PRUEBA/.test(html),'impresión por sucursal');
 const q=await b.newPage(); await q.setContent(html); const pdf=await q.pdf({format:'A4',preferCSSPageSize:true}); require('fs').writeFileSync('/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/ctl.pdf',pdf);
 // aviso al pagar: KM7 incompleto
 await p.click('.pl-ctlov [data-ctlx]'); await p.waitForTimeout(300); await p.click('[data-plh="pag"]'); await p.waitForTimeout(800);
 chk(!!(await p.$('.ico-ov [data-ctlo]')),'botón en pagos');
 const other = su==='KM11'?'F001':'F002';
 await p.click('[data-pgm="1"][data-id="'+other+'"]'); await p.waitForTimeout(400); const msg=await p.evaluate(()=>document.querySelector('.ask-msg')?.textContent||''); chk(/no está completo/.test(msg),'aviso al pagar: '+msg.slice(0,60));
 await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(400); const msg2=await p.evaluate(()=>document.querySelector('.ask-msg')?.textContent||''); chk(msg2 && !/no está completo/.test(msg2),'si confirma sigue al pago normal');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
