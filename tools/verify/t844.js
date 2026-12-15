// v1696 · 💸 Adelanto / descuento de cheques: en el cheque se carga la entidad, lo que TE ENTREGARON y la fecha; el sistema muestra el costo (₲, % en N días, % mensual y anual). Botón ✏️ en Cheques a pagar.
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(), f=d=>{ const x=new Date(); x.setDate(x.getDate()+d); return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); }; window.__f60=f(60); window.__f0=f(0);
  T.chq.push({id:'p1',prov:'PRESTAMO RAMON/DLK',cta:'Basa-G',num:'15603580',monto:30000000,em:f(0),co:f(60),st:'pend',tipo:'CHEQUE',fp:'Cheque diferido',cat:'Préstamo / cuota'}); window.__tes.ui.tab='apag'; window.__tes.open(); });
 await p.waitForTimeout(1200);
 await p.evaluate(()=>window.__txChqForm('p1')); await p.waitForTimeout(600);
 const o='.ico-ov:last-of-type';
 ok(await p.evaluate(()=>/ADELANTO \/ DESCUENTO DE ESTE CHEQUE/.test([...document.querySelectorAll('.ico-ov')].pop().textContent)),'el cheque tiene la sección «💸 Adelanto / descuento»');
 ok(await p.evaluate(()=>{ const ov=[...document.querySelectorAll('.ico-ov')].pop(); return ov.querySelector('[data-k="adR"]').closest('label').style.display==='none'; }),'para pago de mercaderías los campos de adelanto están ocultos');
 await p.evaluate(()=>{ const ov=[...document.querySelectorAll('.ico-ov')].pop(); const m=ov.querySelector('[data-k="mot"]'); m.value=[...m.options].find(o=>/Descuento/.test(o.text)).text; m.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(200);
 ok(await p.evaluate(()=>{ const ov=[...document.querySelectorAll('.ico-ov')].pop(); return ov.querySelector('[data-k="adR"]').closest('label').style.display===''; }),'al elegir «💸 Descuento / adelanto de cheque» aparecen los campos ahí mismo');
 await p.evaluate(()=>{ const ov=[...document.querySelectorAll('.ico-ov')].pop(); const s=(k,v)=>{ const i=ov.querySelector('[data-k="'+k+'"]'); i.value=v; i.dispatchEvent(new Event('input',{bubbles:true})); i.dispatchEvent(new Event('change',{bubbles:true})); }; s('adE','FINANCIERA PRUEBA'); s('adF',window.__f0); s('adR','27000000'); });
 await p.waitForTimeout(300);
 const h=await p.evaluate(()=>([...document.querySelectorAll('.ico-ov')].pop().querySelector('.txAdvH')||{}).innerText||''); ok(/costo ₲ 3\.000\.000/.test(h) && /11,11 % en 60 días/.test(h) && /5,56 % mensual/.test(h),'calcula al escribir: '+h);
 await p.evaluate(()=>{ const ov=[...document.querySelectorAll('.ico-ov')].pop(); const b=ov.querySelector('[data-tx="ok"]')||[...ov.querySelectorAll('button')].find(x=>/Guardar/.test(x.textContent)); b.click(); }); await p.waitForTimeout(600);
 for(let k=0;k<2;k++){ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(300); }
 const adv=await p.evaluate(()=>window.__tes.st().chq.find(x=>x.id==='p1').adv); ok(adv && adv.rec===27000000 && adv.ent==='FINANCIERA PRUEBA','quedó guardado en el cheque '+JSON.stringify(adv)); ok(await p.evaluate(()=>window.__tes.st().chq.find(x=>x.id==='p1').motC==='dsc'),'el cheque queda marcado como descuento de cheque');
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov').forEach(o=>o.remove()); window.__tes.open(); }); await p.waitForTimeout(800);
 const row=await p.evaluate(()=>{ const r=[...document.querySelectorAll('#tesoreria .tes-t tr')].find(x=>/PRESTAMO RAMON/.test(x.innerText)); return r?r.innerText.replace(/\s+/g,' '):''; });
 ok(/Te entregaron ₲ 27\.000\.000/.test(row) && /costo ₲ 3\.000\.000/.test(row),'en Cheques a pagar se ve el costo del adelanto: '+row.slice(0,160));
 ok(await p.evaluate(()=>!!document.querySelector('#tesoreria [data-tesed="p1"]')),'cada cheque tiene ✏️ para editar ahí mismo');
 await p.evaluate(()=>{ window.__tes.ui.tab='dsc'; window.__tes.open(); }); await p.waitForTimeout(800);
 const dv=await p.evaluate(()=>document.getElementById('tesoreria').innerText.replace(/\s+/g,' '));
 ok(/Cheques propios adelantados \(1\)/.test(dv) && /PRESTAMO RAMON/.test(dv) && /3\.000\.000/.test(dv),'en «💵 Descuento de cheques» aparece la lista de cheques propios adelantados con su costo');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t844':'✅ t844'); await b.close(); })();
