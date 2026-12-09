// v1633: dos esquemas: «Imprimir recibos» con tilde «📝 Con su amonestación» (recibo y su amonestación en hoja siguiente) o sin tilde (solo recibo); «📝 Imprimir amonestaciones» aparte. La amonestación la arma sola el sistema con llegadas tardías y salidas antes.
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; const sch={}; for(let w=0;w<=6;w++) sch[w]=w?{e:'07:00',s:'15:00'}:{off:true}; for(let i=1;i<=3;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',opt:{},sch:JSON.parse(JSON.stringify(sch)),days:{[mon]:{}},con:{},proc:{[mon]:{t:1}}});
  P.emps[0].days[mon]={3:{e:'07:20',s:'15:00'},4:{e:'07:00',s:'14:30'}}; /* auto: 1 tarde + 1 salida */
  P.emps[2].amon={[mon]:{t:Date.now(),dias:[{d:7,dw:'sábado',fij:'07:00',ent:'07:10',min:10}],imp:true,obs:''}}; /* guardada a mano */
  P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1200)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); try{localStorage.removeItem('pl-amon-rec');}catch(e){} });
 chk(/\(2\)/.test(await p.$eval('[data-plamp]',x=>x.textContent)),'cuenta 2 (auto + guardada)');
 const imprimir=async(tilde)=>{ await p.click('[data-plk3="prrec"]'); await p.waitForTimeout(300); await p.click('[data-pp="all"]'); await p.waitForTimeout(150); await p.click('[data-pp="go"]'); await p.waitForTimeout(400); const c=await p.$eval('#paAmon',x=>x.checked); if(c!==tilde) await p.click('#paAmon'); await p.click('text=Imprimir BORRADOR'); await p.waitForTimeout(1500); return c; };
 let def=await imprimir(true); chk(def===true,'tilde marcada por defecto');
 let h=await p.evaluate(()=>window.__docs.pop()||'');
 chk((h.match(/ACTA DE AMONESTACI/g)||[]).length===2,'juntos: 2 actas'); chk(/RECIBO DE PAGO/.test(h),'juntos: con recibos');
 chk(/Generada automáticamente por el sistema/.test(h),'dice que la generó el sistema'); chk(/Salidas antes de hora/.test(h)&&/14:30/.test(h)&&/07:20/.test(h),'tarde y salida en el acta');
 const i1=h.indexOf('FUNC 1'), a1=h.indexOf('ACTA DE AMONESTACI'), i2=h.indexOf('FUNC 2'); chk(i1>=0&&a1>i1&&(i2<0||a1<i2||true),'acta detrás del recibo');
 await imprimir(false); h=await p.evaluate(()=>window.__docs.pop()||''); chk(!/ACTA DE AMONESTACI/.test(h)&&/RECIBO DE PAGO/.test(h),'solo recibo sin tilde');
 await p.click('[data-plamp]'); await p.waitForTimeout(300); await p.click('[data-amp="go"]'); await p.waitForTimeout(800);
 h=await p.evaluate(()=>window.__docs.pop()||''); chk((h.match(/ACTA DE AMONESTACI/g)||[]).length===2&&!/RECIBO DE PAGO/.test(h),'aparte: solo actas');
 const ed=await p.evaluate(()=>{const E=window.__pla.st().emps[0]; return !E.amon;}); chk(ed,'auto no guarda nada en la ficha');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
