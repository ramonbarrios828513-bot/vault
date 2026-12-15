// v1693 · ✅ Debitado y pagado con «¿Descontar del saldo del banco?» (Sí / No, el saldo real ya lo incluye) · 🧾 en «Actualizar saldos reales» se ve qué se descuenta y se puede destildar · 🏦 ± Gasto/ingreso del banco (chequera 220.000) que mueve o no el saldo
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(), h=new Date(), H=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0'); window.__H=H; T.sal.push({cta:'Basa-G',f:H,h:'00:00',m:33511893}); T.chq.push({id:'q1',prov:'QUIMFA SA',cta:'Basa-G',num:'15566080',monto:10000000,co:H,st:'pend',tipo:'Diferido'}); window.__tes.ui.tab='apag'; window.__tes.open(); });
 await p.waitForTimeout(1500);
 const sal=()=>p.evaluate(()=>window.__tes.saldo('Basa-G').m);
 await p.evaluate(()=>{ const s=document.querySelector('#tesoreria select[data-tesst="q1"]'); s.value='pag'; s.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(600);
 const fm=await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov')].pop(); return o?o.innerText:''; }); ok(/¿Descontar este cheque del saldo del banco\?/.test(fm),'al marcar pagado pregunta si se descuenta del banco');
 await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov')].pop(); const b=[...o.querySelectorAll('[data-pick]')].find(x=>x.dataset.pick==='no'); b.click(); }); await p.waitForTimeout(200);
 await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov')].pop(); const b=o.querySelector('[data-tx="ok"]')||[...o.querySelectorAll('button')].find(x=>/Guardar/.test(x.textContent)); b.click(); }); await p.waitForTimeout(600);
 for(let k=0;k<2;k++){ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(300); }
 const c1=await p.evaluate(()=>{ const c=window.__tes.st().chq.find(x=>x.id==='q1'); return {st:c.st,nd:c.noDesc}; }); ok(c1.st==='pag' && c1.nd===1,'quedó pagado y marcado «no descontar» '+JSON.stringify(c1));
 ok(await sal()===33511893,'el saldo NO bajó (el saldo real ya lo incluía): '+await sal());
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov').forEach(o=>o.remove()); window.__tes.ui.tab='res'; window.__tes.open(); }); await p.waitForTimeout(800);
 await p.evaluate(()=>document.querySelector('#tesoreria [data-tx2="sal"]').click()); await p.waitForTimeout(700);
 const det=await p.evaluate(()=>{ const d=document.querySelector('.ico-ov tr.tx-det'); if(d) d.querySelector('details').open=true; return d?d.innerText.replace(/\s+/g,' '):''; }); ok(/QUIMFA/.test(det),'«🧾» muestra el cheque pagado en la cuenta: '+det.slice(0,140));
 await p.evaluate(()=>{ const x=document.querySelector('.ico-ov [data-ndc="q1"]'); x.click(); }); await p.waitForTimeout(700);
 ok(await sal()===23511893,'al tildar «descontar» baja 10.000.000: '+await sal());
 await p.evaluate(()=>{ const r=[...document.querySelectorAll('.ico-ov #txST tr[data-row]')].find(x=>/Basa-G/.test(x.textContent)); r.querySelector('[data-s="mv"]:not([data-dep])').click(); }); await p.waitForTimeout(500);
 await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov')].pop(); const m=o.querySelector('[data-k="m"]'); m.value='220000'; m.dispatchEvent(new Event('input',{bubbles:true})); const b=o.querySelector('[data-tx="ok"]')||[...o.querySelectorAll('button')].find(x=>/Guardar/.test(x.textContent)); b.click(); }); await p.waitForTimeout(700);
 for(let k=0;k<2;k++){ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(300); }
 ok(await sal()===23291893,'🏦 Chequera 220.000 descontada del saldo: '+await sal());
 const mv=await p.evaluate(()=>(window.__tes.st().mov||[]).filter(m=>/Chequera/.test(m.mot)).length); ok(mv===1,'queda anotada como movimiento «Chequera»');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t842':'✅ t842'); await b.close(); })();
