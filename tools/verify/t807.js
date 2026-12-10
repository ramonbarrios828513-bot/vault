// v1649: la fila muestra cuántas veces y de qué forma se imprimió el recibo (combinado / separado / pagaré suelto) y si el pagaré vigente ya salió impreso
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const yes=async()=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'e1',cod:'F001',n:'FUNC 1',sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{[mon]:[{t:'-',n:'Adelanto de salario',m:5000000}]},proc:{[mon]:{t:1}},prT:{[mon]:Date.now()}},{id:'e2',cod:'F002',n:'FUNC 2',sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:1}}}]; P.cfg.pgrN=0; P.cur.emp='e2'; P.cur.mon=mon; P.cur.lst=true; P.cfg.ctlPago={[mon]:{KM7:Object.fromEntries(['inv','caja','adel','cred','merma','canje','tarde','proc','gest','csr','cest','crec','fact'].map(k=>[k,{st:'na'}]))}}; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 const row=(id)=>p.evaluate(id=>document.querySelector('#planilla .pl-lst tr[data-plid="'+id+'"]').innerText.replace(/\s+/g,' '),id);
 await p.click('#planilla .pl-lst [data-plneg="1"][data-id="e1"]'); await p.waitForTimeout(300); await p.click('[data-ng="ok"]'); await yes(); await yes(); await p.waitForTimeout(900);
 chk(/pagaré N.º 0001 todavía NO impreso/.test(await row('e1')),'avisa pagaré no impreso');
 const orig=async(sel)=>{ await p.click(sel); await p.waitForTimeout(400); await p.click('.ico-ov [data-pa="orig"]'); await p.waitForTimeout(2300); };
 await orig('#planilla .pl-lst [data-plrecl="e1"]'); let r=await row('e1'); chk(/combinado con pagaré: 1 vez/.test(r)&&/pagaré N.º 0001 impreso 1 vez/.test(r)&&/último: .* combinado/.test(r),'combinado '+r.slice(-300));
 await orig('#planilla .pl-lst [data-plrecs="e1"]'); r=await row('e1'); chk(/recibo separado: 1 vez/.test(r)&&/último: .* recibo separado/.test(r)&&/pagaré N.º 0001 impreso 1 vez/.test(r),'separado '+r.slice(-300));
 await p.click('#planilla .pl-lst [data-plpgr="e1"]'); await p.waitForTimeout(1200); r=await row('e1'); chk(/pagaré suelto: 1 vez/.test(r)&&/pagaré N.º 0001 impreso 2 veces/.test(r),'pagaré suelto '+r.slice(-300));
 // borrador no cuenta
 await p.click('#planilla .pl-lst [data-plrecl="e1"]'); await p.waitForTimeout(400); await p.click('.ico-ov [data-pa="borr"]'); await p.waitForTimeout(2300); r=await row('e1'); chk(/combinado con pagaré: 1 vez/.test(r),'borrador no cuenta');
 await orig('#planilla .pl-lst [data-plrecl="e2"]'); r=await row('e2'); chk(/🧾 recibo: 1 vez/.test(r)&&!/pagaré/.test(r),'recibo común '+r.slice(-200));
 chk(await p.evaluate(()=>!((window.__pla.st().emps[1].proc||{})['2026-11']||{}).mod),'imprimir no marca editado');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
