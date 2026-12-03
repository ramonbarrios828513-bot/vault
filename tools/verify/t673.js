// v1422 · cheque: dueño = modo rápido «pagado hasta la factura N° … de fecha …»; encargado = todas las facturas obligatorias; nota de crédito N° y monto
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768}});
 await p.evaluate(()=>{ window.__tes.open(); }); await p.waitForTimeout(500);
 const goCarga=()=>p.evaluate(()=>[...document.querySelectorAll('#tesoreria button')].find(x=>/Cargar cheques nuevos/.test(x.textContent)).click());
 await goCarga(); await p.waitForTimeout(600);
 ok(await p.evaluate(()=>!!document.getElementById('tesNFH')&&!!document.getElementById('tesNFD')),'dueño: aparece «⚡ pagado HASTA la factura N°» y su fecha');
 ok(await p.evaluate(()=>!!document.getElementById('tesNNC')&&!!document.getElementById('tesNNM')),'campos de nota de crédito: N° y monto');
 const save=(o)=>p.evaluate(o=>{ const v=(id,x)=>{ const e=document.getElementById(id); if(e){ e.value=x; e.dispatchEvent(new Event('input',{bubbles:true})); } }; Object.keys(o).forEach(k=>v(k,o[k])); document.querySelector('[data-tes="simSave"]').click(); for(let i=0;i<3;i++){ const y=document.querySelector('.ask-ov [data-ak=yes], [data-cf=yes]'); if(y) y.click(); } },o);
 await save({tesNP:'DISTRIBUIDORA LA POLICLINICA SA',tesNN:'880101',tesNM:'19887003',tesNF:'2027-01-20',tesNE:'2026-12-01',tesNFH:'60010214502',tesNFD:'2026-11-23',tesNNC:'NC 001-0005',tesNNM:'103.350'}); await p.waitForTimeout(1200);
 const c=await p.evaluate(()=>window.__tes.st().chq.find(x=>x.num==='880101')||{});
 ok(c.fach==='60010214502'&&c.facd==='2026-11-23'&&c.ncn==='NC 001-0005'&&+c.ncm===103350,'dueño guarda sin cargar todas: hasta fact. 60010214502 del 23/11 · NC ₲ 103.350');
 ok(/pagado hasta fact\. 60010214502 del 23\/11/.test(await p.evaluate(()=>document.getElementById('tesoreria').innerText)),'la lista muestra «⚡ pagado hasta fact. … del 23/11» y la NC');
 // encargado
 await p.evaluate(()=>{ window.__T=[]; new MutationObserver(()=>{ document.querySelectorAll('.toast,#toast').forEach(t=>{ const x=t.innerText; if(x&&window.__T[window.__T.length-1]!==x) window.__T.push(x); }); }).observe(document.body,{subtree:true,childList:true,characterData:true}); window.__accOwn0=window.__acc.owner; window.__acc.owner=()=>false; }); await goCarga(); await p.waitForTimeout(600);
 ok(await p.evaluate(()=>!document.getElementById('tesNFH')),'encargado: NO tiene el modo rápido');
 const n0=await p.evaluate(()=>window.__tes.st().chq.length);
 await save({tesNP:'DISTRIBUIDORA LA POLICLINICA SA',tesNN:'880102',tesNM:'500000',tesNF:'2027-01-21',tesNE:'2026-12-01'}); await p.waitForTimeout(900);
 console.log('   TOASTS', JSON.stringify(await p.evaluate(()=>window.__T)).slice(0,600)); console.log('   DBG', await p.evaluate(()=>window.__tes.st().chq.length), n0, (await p.evaluate(()=>[...document.querySelectorAll('.toast,#toast,.ask-ov,.ico-ov')].map(x=>x.innerText.slice(0,150)).join(' // '))).replace(/\n/g,' ')); ok(await p.evaluate(()=>window.__tes.st().chq.length)===n0 && /Es obligatorio para los encargados/.test(JSON.stringify(await p.evaluate(()=>window.__T))),'encargado sin facturas: no deja guardar y avisa');
 await save({tesNP:'DISTRIBUIDORA LA POLICLINICA SA',tesNN:'880102',tesNM:'500000',tesNF:'2027-01-21',tesNE:'2026-12-01',tesNFA:'60010214502, 10010434224'}); await p.waitForTimeout(1000);
 ok(await p.evaluate(()=>(window.__tes.st().chq.find(x=>x.num==='880102')||{}).fac)==='60010214502, 10010434224','encargado con todas las facturas: se guarda');
 await p.evaluate(()=>{ window.__acc.owner=window.__accOwn0; });
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
