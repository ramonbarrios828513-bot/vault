// v1636: botón «🖨️ Recibo» en cada fila de la Lista de todos; imprime solo el recibo de ese funcionario
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=2;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:1}}}); P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 chk((await p.$$('#planilla .pl-lst [data-plrecl]')).length===2,'un botón por fila');
 await p.click('#planilla .pl-lst [data-plrecl="e2"]'); await p.waitForTimeout(400); await p.click('text=Imprimir BORRADOR'); await p.waitForTimeout(1500);
 const h=await p.evaluate(()=>window.__docs.pop()||''); chk(/FUNC 2/.test(h)&&!/FUNC 1/.test(h)&&/RECIBO/.test(h),'solo el recibo de FUNC 2');
 chk(!(await p.evaluate(()=>!!document.querySelector('.pl-pgt'))),'no abrió otra pantalla');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
