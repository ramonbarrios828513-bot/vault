// v1648: conciliado → ✏️ Editar → corregir → guardar firme ⇒ pagaré nuevo SOLO (mismas cuotas) y abre la impresión del recibo
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const yes=async(txt)=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); if(txt!=null) await p.fill('.ask-ov textarea',txt); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'e1',cod:'F001',n:'FUNC 1',sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{[mon]:[{t:'-',n:'Adelanto de salario',m:5000000}]},proc:{[mon]:{t:1}},prT:{[mon]:Date.now()}}]; P.cfg.pgrN=0; P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; const salt='s1'; const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('plk|'+salt+'|1234')); P.cfg.editors=[{n:'ENCARGADO X',code:'ED1',salt:salt,h:Array.from(new Uint8Array(d)).map(x=>x.toString(16).padStart(2,'0')).join('')}]; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 await p.click('#planilla .pl-lst [data-plneg="1"][data-id="e1"]'); await p.waitForTimeout(300); await p.click('[data-ngq="3"]'); await p.click('[data-ng="ok"]'); await yes(); await yes(); await p.waitForTimeout(900);
 chk(await p.evaluate(()=>window.__pla.st().emps[0].debts[0].nro==='0001'),'pagaré 0001');
 await p.click('#planilla .pl-lst [data-pged="e1"]'); await p.waitForTimeout(400); await p.fill('#pkC','ED1'); await p.fill('#pkP','1234'); await p.click('.ico-ov [data-pk="ed"]'); await p.waitForTimeout(500);
 await yes('quiere su incentivo'); await yes(); await yes(); await p.waitForTimeout(800);
 chk(await p.evaluate(()=>!(window.__pla.st().emps[0].debts||[]).length),'pagaré 0001 anulado');
 // corregir: incentivo 1.000.000 (sigue negativo) y guardar firme
 await p.evaluate(async()=>{ const E=window.__pla.st().emps[0]; E.con['2026-11'].push({t:'+',n:'Incentivo',m:1000000,dst:'rec'}); window.__pla.save(); await new Promise(r=>setTimeout(r,300)); E.proc['2026-11']={t:Date.now(),by:'x'}; window.__pla.save(); window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); });
 const st=await p.evaluate(()=>{ const P=window.__pla.st(),E=P.emps[0]; return {d:E.debts, neto:window.__pla.calc(E,'2026-11',P.cfg).neto, log:E.payLog['2026-11'], ov:!!document.querySelector('.ico-ov [data-pa="orig"]'), hist:JSON.stringify(P.hist||[])}; });
 
 const d=(st.d||[])[0]; chk(d&&d.nro==='0002'&&d.reem==='0001'&&d.cuota===Math.ceil(d.total/3)&&d.start==='2026-12','pagaré nuevo 0002 en 3 cuotas');
 chk(st.ov,'abre la impresión'); chk(/Pagaré nuevo N.º 0002/.test(st.hist),'historial');
 await p.click('.ico-ov [data-pa="orig"]'); await p.waitForTimeout(2500); const h=await p.evaluate(()=>window.__docs.join('')); chk(/PAGARÉ A LA ORDEN N.º 0002/.test(h)&&/REEMPLAZA/.test(h),'recibo con pagaré nuevo y aviso de reemplazo');
 // no repite
 await p.evaluate(async()=>{ window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); }); chk(await p.evaluate(()=>window.__pla.st().emps[0].debts.length===1),'no duplica');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
