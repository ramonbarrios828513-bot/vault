// v1717 · Cheques a pagar: resumen «A pagar hoy vs saldo», aviso de cuenta desvinculada con cheques (↩️ Reactivar) y ✅ CHEQUES YA PAGADOS con filtros (mes, rango, banco, búsqueda) para corregir
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:800}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ const T=window.__tes.st(), h=new Date(), H=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0'); window.__H=H; const pm=new Date(h.getFullYear(),h.getMonth()-1,10), PM=pm.getFullYear()+'-'+String(pm.getMonth()+1).padStart(2,'0')+'-10';
   T.sal.push({cta:'Itau-G',f:H,h:'00:00',m:1000000}); T.sal.push({cta:'Basa-G',f:H,h:'00:00',m:9000000});
   T.chq.push({id:'a1',prov:'ALFA SA',cta:'Itau-G',num:'1',monto:3000000,co:H,st:'pend'}); T.chq.push({id:'b1',prov:'BETA SA',cta:'Basa-G',num:'2',monto:4000000,co:H,st:'pend'});
   T.chq.push({id:'p1',prov:'PAGADO HOY',cta:'Itau-G',num:'3',monto:500000,co:H,fdeb:H,st:'pag',conc:{f:H,at:new Date().toISOString(),vis:'banco'}}); T.chq.push({id:'p2',prov:'PAGADO VIEJO',cta:'Itau-G',num:'4',monto:700000,co:PM,fdeb:PM,st:'pag',conc:{f:PM,at:new Date().toISOString(),vis:'banco'}});
   T.cfg=T.cfg||{}; T.cfg.ctaOff={'Basa-G':H}; window.__tes.ui.tab='apag'; window.__tes.ui.aq=''; window.__tes.ui.acta=''; window.__tes.open(); });
 await p.waitForTimeout(1500);
 const res=await p.evaluate(()=>{ const r=document.querySelector('#tesoreria .ap-res'); return r?r.innerText:''; }); ok(/A pagar (hoy|\S+ \d\d\/\d\d)/.test(res)&&/Falta depositar: ₲ 2\.500\.000/.test(res),'resumen con lo que falta: '+res.replace(/\s+/g,' ').slice(0,140));
 const off=await p.evaluate(()=>{ const x=document.querySelector('#tesoreria [data-ctaon="Basa-G"]'); return x?x.closest('div').parentElement.innerText:''; }); ok(/Basa-G/.test(off)&&/desvinculada/.test(off),'aviso de Basa-G desvinculada con Reactivar');
 await p.click('#tesoreria [data-ctaon="Basa-G"]'); await p.waitForTimeout(400); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>!((window.__tes.st().cfg.ctaOff||{})['Basa-G'])),'Reactivar desde Cheques a pagar funciona');
 await p.click('#tesoreria [data-ppx="tog"]'); await p.waitForTimeout(600);
 let t=await p.evaluate(()=>document.getElementById('apPag').innerText); ok(/PAGADO HOY/.test(t)&&!/PAGADO VIEJO/.test(t),'pagados de este mes');
 await p.click('#tesoreria [data-ppx="mant"]'); await p.waitForTimeout(600); t=await p.evaluate(()=>document.getElementById('apPag').innerText); ok(/PAGADO VIEJO/.test(t)&&!/PAGADO HOY/.test(t),'mes anterior');
 await p.click('#tesoreria [data-ppx="todo"]'); await p.waitForTimeout(600); t=await p.evaluate(()=>document.getElementById('apPag').innerText); ok(/PAGADO VIEJO/.test(t)&&/PAGADO HOY/.test(t),'todo');
 await p.evaluate(()=>{ const i=document.querySelector('#tesoreria [data-ppk="ppD1"]'); i.value=window.__H; i.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(600); t=await p.evaluate(()=>document.getElementById('apPag').innerText); ok(/PAGADO HOY/.test(t)&&!/PAGADO VIEJO/.test(t),'rango desde hoy');
 ok(/HOY .*1 cheque\(s\) debitado/.test(await p.evaluate(()=>{ const r=document.querySelector('#apPag tr.pp-day'); return r?r.innerText:''; })),'agrupado por día de débito (📅 HOY …)');
 ok(await p.evaluate(()=>!!document.querySelector('#apPag [data-tes="ndTog"][data-id="p1"]')&&!!document.querySelector('#apPag [data-tes="edit"][data-id="p1"]')&&!!document.querySelector('#apPag select[data-tesst="p1"]')),'se puede editar, cambiar estado y descuento');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'sin desborde horizontal');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(fail?'❌ t859':'✅ t859'); })();
