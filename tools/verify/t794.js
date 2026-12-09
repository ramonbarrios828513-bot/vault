// v1627: elegir qué secciones se imprimen; «Solo estrategias» sin números (sin metas, montos, escala, remuneración); motivos falleció / ya no lo necesita
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'x18',cod:'F018',n:'DIECIOCHO PRUEBA',sal:3044000,suc:'FRCO',opt:{},days:{},con:{},proc:{}}]; P.cfg.escritos=[]; P.cur.emp='x18'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,900)); });
 await p.click('#planilla [data-rhesc]'); await p.waitForTimeout(300); await p.click('[data-esn="obj"]'); await p.waitForTimeout(400);
 await p.fill('[data-ese="m0"]','25.000.000'); await p.fill('[data-ese="i0"]','200.000'); await p.waitForTimeout(800);
 let t=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerText); chk(/OBJETIVO DE INCENTIVO/.test(t)&&/1\.200\.000/.test(t)&&/Falleció/.test(t)&&/pésame/i.test(t),'completo con motivos nuevos');
 await p.click('[data-espre="estr"]'); await p.waitForTimeout(500);
 t=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerText);
 chk(/GUÍA DE TRABAJO/.test(t)&&/RECUPERAR/.test(t)&&/CAPTAR/.test(t)&&/MENSAJES/.test(t),'estrategias presentes');
 chk(!/₲/.test(t)&&!/INCENTIVO/.test(t)&&!/REMUNERACIÓN/.test(t)&&!/100 clientes/.test(t)&&!/35 clientes/.test(t),'sin números: '+(t.match(/₲[^\n]{0,30}/)||[''])[0]);
 // destildar una sección a mano
 await p.click('[data-ess2="msg"]'); await p.waitForTimeout(800); t=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerText); chk(!/MENSAJES PARA LOS CLIENTES/.test(t),'destildar saca la sección');
 await p.click('[data-ess]'); await p.waitForTimeout(200); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(300);
 chk(await p.evaluate(()=>/^Guía de trabajo/.test(window.__pla.st().cfg.escritos[0].tit)),'título de guía');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
