// v1608: quitar sucursal repetida sin funcionarios (doble confirmación); con funcionarios no se puede
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; const mk=(id,n,suc)=>({id,cod:id,n,sal:3044000,suc,mod:'ips',opt:{},days:{},con:{},proc:{[mon]:{t:Date.now(),modOk:1}}}); P.emps=[mk('F001','UNO','SA2')]; P.cfg.sucs=[{s:'SA2',emp:'A',tit:'TA'},{s:'STA ANA',emp:'A',tit:'TA'}]; P.cur=P.cur||{}; P.cur.emp='F001'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1000)); document.querySelector('[data-plsp]').click(); await new Promise(r=>setTimeout(r,500)); });
 const n=await p.$$eval('[data-spdel]',x=>x.length); chk(n===1,'un solo botón quitar (la sin funcionarios)');
 await p.click('[data-spdel]'); await p.waitForTimeout(300); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(300); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(600);
 const s=await p.evaluate(()=>window.__pla.st().cfg.sucs.map(x=>x.s).join(',')); chk(s==='SA2','STA ANA quitada: '+s);
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
