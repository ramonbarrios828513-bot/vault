// v1638: marcar pagado sube la hora de cambio (mt) aunque la nube haya recargado los datos; así la copia de la nube no pisa el pagado
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const yes=async()=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=2;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',solo:true,mt:1000,opt:{},days:{},con:{},proc:{[mon]:{t:1}},prT:{[mon]:Date.now()}}); P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; P.cfg.ctlPago={[mon]:{KM7:Object.fromEntries(['inv','caja','adel','cred','merma','canje','tarde','proc','gest','csr','cest','crec','fact'].map(k=>[k,{st:'na'}]))}}; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); P.emps[1].mt=1000; });
 /* simula que la nube recargó los datos justo antes (fuerza re-preparar la memoria de cambios) */
 await p.evaluate(()=>{ window.__qPlPrime && window.__qPlPrime(); });
 await p.click('#planilla .pl-lst [data-pgm="1"][data-id="e2"]'); await yes(); await yes(); await p.waitForTimeout(600);
 const r=await p.evaluate(()=>{ const E=window.__pla.st().emps[1]; return {mt:E.mt, pay:JSON.stringify(E.pay)}; });
 console.log(JSON.stringify(r)); chk(r.mt>1000,'mt subió'); chk(/pg":true/.test(r.pay),'pagado guardado');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
