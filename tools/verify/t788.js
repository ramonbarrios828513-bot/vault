// v1612: Escritos de RRHH: botón en planilla, objetivo de incentivo armado con datos, editar, guardar en el Baúl, reabrir, imprimir; IA avisa si no está
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'F018',cod:'F018',n:'PRUEBA UNO DOS',sal:3044000,suc:'FRCO',cargo:'VENDEDORA',mod:'fac',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),modOk:1}}}]; P.cfg.sucs=[{s:'FRCO',emp:'EMPRESA X',tit:'TITULAR X'}]; delete P.cfg.escritos; P.cur=P.cur||{}; P.cur.emp='F018'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); });
 chk(!!(await p.$('#planilla [data-rhesc]')),'botón en planilla');
 await p.click('#planilla [data-rhesc]'); await p.waitForTimeout(300); chk(!(await p.$('#escudo:not([hidden])')) && !(await p.evaluate(()=>/ESCUDO NISSI/.test(document.body.innerText))),'no abre ESCUDO NISSI'); await p.click('[data-esn="obj"]'); await p.waitForTimeout(500);
 let t=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerText);
 chk(/OBJETIVO DE INCENTIVO — DICIEMBRE 2026/.test(t),'mes siguiente'); chk(/35 clientes por día/.test(t)&&/1\.200\.000 por día/.test(t),'meta 35 clientes 1.200.000'); chk(/27 días de trabajo/.test(t)&&/32\.400\.000/.test(t),'mes = 27 días: '+(t.match(/En .{0,60}/)||[''])[0]);
 chk(/CAPTAR CLIENTES NUEVOS/.test(t)&&/RECUPERAR A LOS CLIENTES QUE NO VIENEN MÁS/.test(t)&&/Qué preguntar/.test(t)&&/INFORME DE CADA CLIENTE CONTACTADO/.test(t),'secciones captar/recuperar/informe');
 chk(/100 clientes por día/.test(t)&&/Pedir referidos|Escribir al referido/.test(t)&&/equivalente de otro laboratorio/.test(t),'plan y mensajes'); chk(/EMPRESA X — TITULAR X/.test(t),'membrete de su patronal'); chk(!/comisi[oó]n/i.test(t),'sin la palabra comisión');
 // escala + armar
 await p.fill('[data-ese="m0"]','26000000'); await p.fill('[data-ese="i0"]','200000'); await p.fill('[data-ese="m1"]','30000000'); await p.fill('[data-ese="i1"]','350000'); await p.fill('[data-esf="ref"]','30'); await p.click('[data-esa]'); await p.waitForTimeout(300);
 t=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerText); chk(/INCENTIVO DE DICIEMBRE 2026/.test(t)&&/350\.000/.test(t)&&/mínimo 30 referidos/.test(t),'escala y referidos');
 // editar a mano y guardar
 await p.evaluate(()=>{ const d=document.querySelector('.pl-escov .ed-doc'); d.querySelector('h1').textContent='OBJETIVO EDITADO A MANO'; d.dispatchEvent(new Event('input',{bubbles:true})); });
 await p.click('[data-ess]'); await p.waitForTimeout(200); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(300);
 const L=await p.evaluate(()=>window.__pla.st().cfg.escritos.map(d=>({tit:d.tit, h:/EDITADO A MANO/.test(d.html), m:d.f.mes})));
 chk(L.length===1&&L[0].h&&L[0].m==='2026-12'&&/Objetivo de incentivo · diciembre 2026 · PRUEBA UNO DOS/.test(L[0].tit),'guardado '+JSON.stringify(L));
 // reabrir desde la lista
 await p.click('[data-esl]'); await p.waitForTimeout(300); await p.click('[data-eso]'); await p.waitForTimeout(300); t=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerText); chk(/EDITADO A MANO/.test(t),'reabre con lo editado');
 // IA sin claude: avisa
 await p.click('[data-esia]'); await p.waitForTimeout(300); const ts=await p.evaluate(()=>[...document.querySelectorAll('.toast,#toast,[class*=toast]')].map(x=>x.textContent).join(' ')); chk(/dentro de Claude/.test(ts),'IA avisa fuera de Claude');
 // IA con claude simulado
 await p.evaluate(()=>{ window.claude={use:async(n)=>n==='sample'?(async(q,o)=>{ window.__q=q; return {text:'<h1>MEJORADO POR IA</h1><p>ok</p>'}; }):null}; }); await p.click('[data-esia]'); await p.waitForTimeout(600); console.log(await p.evaluate(()=>JSON.stringify({c:typeof window.claude, u:typeof (window.claude&&window.claude.use), q:(window.__q||'').length, d:document.querySelector('.pl-escov .ed-doc').innerText.slice(0,80), b:document.querySelector('[data-esia]').textContent})));
 t=await p.evaluate(()=>({d:document.querySelector('.pl-escov .ed-doc').innerText, q:window.__q||''})); chk(/MEJORADO POR IA/.test(t.d)&&/comisión/.test(t.q)&&/EDITADO A MANO/.test(t.q),'IA mejora con reglas');
 // v1613: conversación: consultar no cambia la hoja, usar respuesta sí, se guarda
 await p.evaluate(()=>{ window.claude={use:async(n)=>n==='sample'?(async(q,o)=>{ window.__q2=q; return {text:/Incorporá/.test(q)?'<h1>CON IDEA</h1><p>idea aplicada</p>':'Tres ideas: 1) tarjetas 2) sorteo 3) visitas'}; }):null}; });
 const antes=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerHTML);
 await p.fill('[data-esq]','dame ideas de referidos'); await p.click('[data-esc1]'); await p.waitForTimeout(500);
 let c=await p.evaluate(()=>({l:document.querySelector('.es-ch-l').innerText, d:document.querySelector('.pl-escov .ed-doc').innerHTML, q:window.__q2||''}));
 chk(/Tres ideas/.test(c.l)&&c.d===antes&&/PREGUNTA DEL DUEÑO: dame ideas/.test(c.q)&&/salario base/.test(c.q),'consultar responde sin tocar la hoja');
 await p.click('[data-esuse]'); await p.waitForTimeout(500); c=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerText); chk(/CON IDEA/.test(c),'usar respuesta en la hoja');
 await p.click('[data-ess]'); await p.waitForTimeout(200); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(300);
 c=await p.evaluate(()=>window.__pla.st().cfg.escritos[0].chat.length); chk(c>=2,'conversación guardada '+c);
 // v1615: cambiar de funcionario rearma con su sucursal y patronal
 const rr=await p.evaluate(async()=>{ const P=window.__pla.st(); P.emps.push({id:'F099',cod:'F099',n:'OTRA PERSONA',sal:3044000,suc:'KM11',cargo:'VENDEDORA',opt:{},days:{},con:{},proc:{}}); P.cfg.sucs.push({s:'KM11',emp:'EMPRESA Y',tit:'TITULAR Y'},{s:'SA2',emp:'MISMO NOMBRE',tit:'MISMO NOMBRE'}); P.emps.push({id:'F098',cod:'F098',n:'TERCERA',sal:3044000,suc:'SA2',opt:{},days:{},con:{},proc:{}}); window.__plEscOpen(); document.querySelector('[data-esn="obj"]').click(); await new Promise(r=>setTimeout(r,300)); const o=document.querySelector('.pl-escov'); const sel=o.querySelector('[data-esf="emp"]'); sel.value='F099'; sel.dispatchEvent(new Event('change',{bubbles:true})); await new Promise(r=>setTimeout(r,300)); const a=document.querySelector('.ask-ov [data-ak=no]'); if(a) a.click(); await new Promise(r=>setTimeout(r,300)); return {d:o.querySelector('.ed-doc').innerText.slice(0,200), i:o.querySelector('[data-esinfo]').textContent}; });
 chk(/EMPRESA Y — TITULAR Y/.test(rr.d)&&/Sucursal KM11/.test(rr.d)&&/OTRA PERSONA/.test(rr.d)&&/Patronal: EMPRESA Y · TITULAR Y/.test(rr.i),'se relaciona solo: '+JSON.stringify(rr));
 const dd=await p.evaluate(async()=>{ const o=document.querySelector('.pl-escov'); const sel=o.querySelector('[data-esf="emp"]'); sel.value='F098'; sel.dispatchEvent(new Event('change',{bubbles:true})); await new Promise(r=>setTimeout(r,300)); const a=document.querySelector('.ask-ov [data-ak=no]'); if(a) a.click(); await new Promise(r=>setTimeout(r,300)); const t=o.querySelector('.ed-doc').innerText; const r=t.slice(0,60); sel.value='F099'; sel.dispatchEvent(new Event('change',{bubbles:true})); await new Promise(r=>setTimeout(r,300)); const a2=document.querySelector('.ask-ov [data-ak=no]'); if(a2) a2.click(); await new Promise(r=>setTimeout(r,300)); return r; });
 chk(/MISMO NOMBRE/.test(dd)&&!/MISMO NOMBRE — MISMO NOMBRE/.test(dd),'nombre una sola vez: '+dd);
 // imprimir
 const html=await p.evaluate(()=>{ let got=null; const d=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'srcdoc'); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){got=v;},configurable:true}); document.querySelector('[data-espp]').click(); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',d); return got; }); chk(html&&/OTRA PERSONA/.test(html)&&/EMPRESA Y/.test(html),'imprime');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
