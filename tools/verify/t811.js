// v1652: si al imprimir hay otro cambio sin guardar en un funcionario procesado (y el Baúl lo deshace), el ORIGINAL impreso igual queda registrado y se habilita 💵 Pagar
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'e1',cod:'F011',n:'FUNC 1',sal:3044000,suc:'KM8',mod:'factura',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:Date.now()-5000,ed:1}}}]; P.cfg.plkMode='clave'; P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; P.cfg.ctlPago={[mon]:{KM8:Object.fromEntries(['inv','caja','adel','cred','merma','canje','tarde','proc','gest','csr','cest','crec','fact'].map(k=>[k,{st:'na'}]))}}; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 // cambio automático sin guardar (como hacen algunos cálculos al dibujar)
 await p.evaluate(()=>{ window.__pla.st().emps[0].opt.autoX=1; });
 await p.evaluate(()=>document.querySelector('#planilla .pl-lst [data-plrecl="e1"]').click()); await p.waitForTimeout(500); await p.evaluate(()=>[...document.querySelectorAll('.ico-ov [data-pa="orig"]')].pop().click()); await p.waitForTimeout(2600);
 await p.evaluate(()=>document.querySelectorAll('.ico-ov').forEach(o=>o.remove()));
 await p.evaluate(async()=>{ window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); });
 const r=await p.evaluate(()=>{ const E=window.__pla.st().emps[0], tr=document.querySelector('#planilla .pl-lst tr[data-plid="e1"]'); return {prn:E.prn, prT:E.prT, txt:tr.innerText.replace(/\s+/g,' ').slice(-160), pay:!!tr.querySelector('[data-pgm="1"]')}; });
 chk(r.prn&&r.prT&&/recibo impreso 1 vez/.test(r.txt)&&r.pay,'impreso queda y Pagar se habilita '+JSON.stringify(r));
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
