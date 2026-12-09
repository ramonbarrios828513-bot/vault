// v1632: el recibo se imprime SOLO (sin la amonestación); «📝 Imprimir amonestaciones» las imprime aparte, una por hoja
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=3;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:1}}}); P.emps[0].amon={[mon]:{t:Date.now(),dias:[{d:3,min:15},{d:5,min:20}],imp:true,obs:''}}; P.emps[2].amon={[mon]:{t:Date.now(),dias:[{d:7,min:10}],imp:true,obs:''}}; P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); window.__docs=[]; const d=Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype,'srcdoc'); Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 chk(!!(await p.$('[data-plamp]')),'botón amonestaciones'); chk(/\(2\)/.test(await p.$eval('[data-plamp]',x=>x.textContent)),'cuenta 2');
 await p.click('[data-plk3="prrec"]'); await p.waitForTimeout(300); await p.click('[data-pp="all"]'); await p.waitForTimeout(150); await p.click('[data-pp="go"]'); await p.waitForTimeout(400); await p.click('text=Imprimir BORRADOR'); await p.waitForTimeout(1500);
 let h=await p.evaluate(()=>window.__docs.pop()||''); chk(h&&!/ACTA DE AMONESTACI/.test(h)&&/RECIBO DE PAGO/.test(h),'recibo sin amonestación');
 await p.click('[data-plamp]'); await p.waitForTimeout(300); await p.click('[data-amp="go"]'); await p.waitForTimeout(800);
 h=await p.evaluate(()=>window.__docs.pop()||''); chk((h.match(/ACTA DE AMONESTACI/g)||[]).length===2&&!/RECIBO DE PAGO/.test(h)&&/FUNC 1/.test(h)&&/FUNC 3/.test(h),'amonestaciones aparte');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
