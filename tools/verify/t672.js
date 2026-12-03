// v1421 · cheque: N° de recibo y factura(s) que paga (al cargar, al editar y en las listas)
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768}});
 await p.evaluate(()=>{ window.__tes.open(); }); await p.waitForTimeout(500);
 await p.evaluate(()=>[...document.querySelectorAll('#tesoreria button')].find(x=>/Cargar cheques nuevos/.test(x.textContent)).click()); await p.waitForTimeout(600);
 ok(await p.evaluate(()=>!!document.getElementById('tesNR')&&!!document.getElementById('tesNFA')),'el formulario tiene «N° de recibo» y «Factura(s) que paga»');
 await p.evaluate(()=>{ const v=(id,x)=>{ const e=document.getElementById(id); e.value=x; e.dispatchEvent(new Event('input',{bubbles:true})); }; v('tesNP','PROV RECIBO'); v('tesNN','770001'); v('tesNM','11397925'); v('tesNF','2027-01-15'); v('tesNE','2026-12-01'); v('tesNR','003021-00001535'); v('tesNFA','001-001-0024225, 001-001-0024226'); document.querySelector('[data-tes="simSave"]').click(); for(let i=0;i<3;i++){ const y=document.querySelector('.ask-ov [data-ak=yes], [data-cf=yes]'); if(y) y.click(); } }); await p.waitForTimeout(1200);
 const c=await p.evaluate(()=>window.__tes.st().chq.find(x=>x.num==='770001')||{});
 ok(c.rec==='003021-00001535'&&c.fac==='001-001-0024225, 001-001-0024226','se guardan recibo y facturas');
 const t=await p.evaluate(()=>document.getElementById('tesoreria').innerText);
 ok(/Recibo 003021-00001535/.test(t)&&/Fact\. 001-001-0024225/.test(t),'la lista muestra 🧾 Recibo y 📄 Fact. debajo del proveedor');
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
