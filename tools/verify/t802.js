// v1637: tilde por fila en la Lista de todos, Marcar todos / Desmarcar, imprimir solo los marcados
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=4;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:1}}}); P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 chk((await p.$$('#planilla .pl-lst [data-plsel]')).length===4,'4 tildes'); chk(await p.$eval('[data-plsela="go"]',x=>x.disabled),'imprimir desactivado sin tildes');
 const emp0=await p.evaluate(()=>window.__pla.st().cur.emp);
 await p.click('[data-plsela="all"]'); await p.waitForTimeout(300); await p.click('#planilla .pl-lst [data-plsel="e3"]'); await p.waitForTimeout(400);
 chk(await p.evaluate(()=>window.__pla.st().cur.emp)===emp0,'tildar no abre el funcionario');
 chk(/\(3\)/.test(await p.$eval('[data-plsela="go"]',x=>x.textContent)),'3 marcados');
 await p.click('[data-plsela="go"]'); await p.waitForTimeout(400); await p.click('text=Imprimir BORRADOR'); await p.waitForTimeout(1500);
 const h=await p.evaluate(()=>window.__docs.pop()||''); chk(/FUNC 1/.test(h)&&/FUNC 2/.test(h)&&!/FUNC 3/.test(h)&&/FUNC 4/.test(h),'imprime los 3 marcados sin FUNC 3');
 await p.click('[data-plsela="none"]'); await p.waitForTimeout(300); chk(/\(0\)/.test(await p.$eval('[data-plsela="go"]',x=>x.textContent)),'desmarcar todos');
 await p.click('#planilla .pl-lst [data-plsel="e2"]'); await p.waitForTimeout(300);
 await p.screenshot({path:'/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/sel.png'});
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
