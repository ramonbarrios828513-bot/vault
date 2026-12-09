// v1618: importar un escrito .json (busca al funcionario por código/nombre y arma con su sucursal y patronal) y .txt; exportar
const setup=require('./rvlib.js'); const FILE='/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/out/Objetivo_Emilce_Diciembre2026.json';
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'x1',cod:'F001',n:'OTRA',sal:3044000,suc:'KM11',opt:{},days:{},con:{},proc:{}},{id:'x18',cod:'F018',n:'EMILCE CONTRERA LESME',sal:3044000,suc:'FRCO',cargo:'VENDEDORA',opt:{},days:{},con:{},proc:{}}]; P.cfg.sucs=[{s:'FRCO',emp:'EMPRESA X',tit:'TITULAR X',ruc:'000-0'},{s:'KM11',emp:'EMPRESA Y',tit:'TITULAR Y'}]; P.cfg.escritos=[]; P.cur.emp='x1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1000)); });
 await p.click('#planilla [data-rhesc]'); await p.waitForTimeout(300);
 await p.setInputFiles('.pl-escov [data-esfile]', FILE); await p.waitForTimeout(800);
 let r=await p.evaluate(()=>{ const o=document.querySelector('.pl-escov'); return {t:o.querySelector('.ed-doc').innerText, sel:o.querySelector('[data-esf="emp"]').value, i:o.querySelector('[data-esinfo]').textContent}; });
 chk(r.sel==='x18','encuentra al funcionario por código'); chk(/EMPRESA X — TITULAR X — RUC 000-0/.test(r.t)&&/Sucursal FRCO/.test(r.t)&&/EMILCE CONTRERA LESME/.test(r.t),'membrete y sucursal de su patronal');
 chk(/DICIEMBRE 2026/.test(r.t)&&/35 clientes por día/.test(r.t)&&/32\.400\.000/.test(r.t)&&/₲ 30\.000\.000 por mes/.test(r.t)&&/enero de 2027/.test(r.t)&&/RECUPERAR/.test(r.t)&&/horario de caja/.test(r.t),'contenido del objetivo');
 // v1622: cambiar la escala actualiza la hoja sola y guardar guarda lo último
 const es=await p.evaluate(async()=>{ const o=document.querySelector('.pl-escov'), m=o.querySelector('[data-ese="i1"]'); m.value='400.000'; m.dispatchEvent(new Event('input',{bubbles:true})); await new Promise(r=>setTimeout(r,800)); return o.querySelector('.ed-doc').innerText; });
 chk(/400\.000/.test(es),'escala nueva pasa sola a la hoja');
 // v1620: cambiar el mes actualiza la liquidación y los días, y rearma
 const mm=await p.evaluate(async()=>{ const o=document.querySelector('.pl-escov'), m=o.querySelector('[data-esf="mes"]'); m.dispatchEvent(new FocusEvent('focusin',{bubbles:true})); m.value='2027-01'; m.dispatchEvent(new Event('change',{bubbles:true})); await new Promise(r=>setTimeout(r,300)); return {liq:o.querySelector('[data-esf="liq"]').value, t:o.querySelector('.ed-doc').innerText}; });
 chk(mm.liq==='febrero de 2027'&&/ENERO 2027/.test(mm.t)&&/Se liquida en febrero de 2027/.test(mm.t)&&/26 días de trabajo/.test(mm.t),'cambio de mes: '+mm.liq+' '+(mm.t.match(/En \d+ días/)||[''])[0]);
 await p.click('[data-ess]'); await p.waitForTimeout(200); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(300);
 chk(await p.evaluate(()=>window.__pla.st().cfg.escritos.length===1 && /400\.000/.test(window.__pla.st().cfg.escritos[0].html)),'guardado con lo último');
 // exportar
 const [dl]=await Promise.all([p.waitForEvent('download',{timeout:5000}).catch(()=>null), p.click('[data-esexp]')]); chk(!!dl,'exporta archivo');
 // txt
 require('fs').writeFileSync('/tmp/claude-0/nota.txt','Hola\n\nEsto es una nota.'); await p.click('[data-esl]'); await p.waitForTimeout(300); await p.setInputFiles('.pl-escov [data-esfile]','/tmp/claude-0/nota.txt'); await p.waitForTimeout(600);
 r=await p.evaluate(()=>document.querySelector('.pl-escov .ed-doc').innerHTML); chk(/Esto es una nota/.test(r),'importa txt');
 // v1619: pegar el texto (sin archivo)
 const J=require('fs').readFileSync(FILE,'utf8'); await p.click('[data-esl]'); await p.waitForTimeout(300); await p.click('[data-espaste]'); await p.waitForTimeout(200); await p.fill('.ask-ov .ask-in', 'Copiado del chat: '+J.replace(/\n\s*/g,' ')); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(600);
 r=await p.evaluate(()=>{ const o=document.querySelector('.pl-escov'); return {t:o.querySelector('.ed-doc').innerText, sel:o.querySelector('[data-esf="emp"]').value}; }); chk(r.sel==='x18'&&/35 clientes por día/.test(r.t),'pegar texto importa');
 // v1621: imprimir objetivos de cada funcionario (uno por hoja)
 const ph=await p.evaluate(async()=>{ const P=window.__pla.st(); P.cfg.escritos.push({id:'z2',tipo:'obj',tit:'otro',t:Date.now(),f:{emp:'x1',mes:(P.cfg.escritos[0]||{f:{}}).f.mes},html:'<h1>OBJETIVO DE OTRA</h1>'}); window.__plEscOpen(); await new Promise(r=>setTimeout(r,200)); let got=null; const d=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'srcdoc'); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){got=v;},configurable:true}); document.querySelector('[data-espall]').click(); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',d); P.cfg.escritos.pop(); return got||''; });
 chk((ph.match(/class="pgb"/g)||[]).length===2&&/OBJETIVO DE OTRA/.test(ph)&&/EMILCE/.test(ph),'imprime todos, uno por hoja');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
