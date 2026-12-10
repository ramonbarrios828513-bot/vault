// v1653: al volver de la ventana de imprimir se renueva la «intención» (el espejo sube lo marcado, no lo vuelve atrás) · chip del conciliado en amarillo (pagado)
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const yes=async()=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'e1',cod:'F004',n:'FUNC 1',sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{[mon]:[{t:'-',n:'Adelanto de salario',m:5000000}]},proc:{[mon]:{t:1}},prT:{[mon]:Date.now()}}]; P.cfg.pgrN=0; P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); });
 await p.evaluate(()=>{ window.__svI.at=0; const fr=document.createElement('iframe'); document.body.appendChild(fr); window.__qPrKeep(fr); });
 chk(await p.evaluate(()=>Date.now()-window.__svI.at<5000),'renueva la intención al volver de imprimir');
 await p.click('#planilla .pl-lst [data-plneg="1"][data-id="e1"]'); await p.waitForTimeout(300); await p.click('[data-ng="ok"]'); await yes(); await yes(); await p.waitForTimeout(900);
 await p.evaluate(async()=>{ window.__pla.st().cur.lst=false; window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); });
 const ch=await p.evaluate(()=>{ const c=document.querySelector('#planilla [data-plkgo="e1"]'); return c? c.className+' '+c.textContent:''; }); chk(/plk-chpg/.test(ch)&&/💵/.test(ch),'chip amarillo '+ch);
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
