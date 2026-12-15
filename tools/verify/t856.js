// v1714 · en la lista de cheques, cada cheque pagado del banco tiene «➖ Se descuenta / 🚫 NO se descuenta · cambiar» con confirmación y saldo antes → después
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:800}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ const T=window.__tes.st(), h=new Date(), H=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0'); T.sal.push({cta:'Basa-G',f:H,h:'00:00',m:33511893}); T.chq.push({id:'q1',prov:'QUIMFA SA',cta:'Basa-G',num:'15566080',monto:10000000,co:H,fdeb:H,st:'pag',noDesc:1,conc:{f:H,at:new Date().toISOString(),vis:'banco'},man:{st:1}}); window.__tes.ui.tab='chq'; window.__tes.ui.est='pag'; window.__tes.ui.rng=''; window.__tes.open(); });
 await p.waitForTimeout(1500);
 const sal=()=>p.evaluate(()=>window.__tes.saldo('Basa-G').m);
 ok(await sal()===33511893,'antes: no se descuenta');
 const bt=await p.evaluate(()=>{ const x=document.querySelector('#tesoreria [data-tes="ndTog"][data-id="q1"]'); return x?x.textContent:''; }); ok(/NO se descuenta/.test(bt),'botón visible en el cheque: '+bt);
 await p.evaluate(()=>document.querySelector('#tesoreria [data-tes="ndTog"][data-id="q1"]').click()); await p.waitForTimeout(400);
 const ask=await p.evaluate(()=>{ const a=document.querySelector('.ask-ov'); return a?a.innerText:''; }); ok(/Saldo ahora: ₲ 33\.511\.893/.test(ask)&&/Queda en: ₲ 23\.511\.893/.test(ask),'pregunta con antes → después');
 await p.evaluate(()=>{ const n=document.querySelector('.ask-ov [data-ak=no]'); n&&n.click(); }); await p.waitForTimeout(300);
 ok(await sal()===33511893,'con «No» no cambia nada');
 await p.evaluate(()=>document.querySelector('#tesoreria [data-tes="ndTog"][data-id="q1"]').click()); await p.waitForTimeout(400);
 await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(600);
 ok(await sal()===23511893,'con «Sí» se descuenta: '+await sal());
 const bt2=await p.evaluate(()=>{ const x=document.querySelector('#tesoreria [data-tes="ndTog"][data-id="q1"]'); return x?x.textContent:''; }); ok(/Se descuenta/.test(bt2),'el botón cambia: '+bt2);
 const lg=await p.evaluate(()=>JSON.stringify(window.__tes.st().hist||[]).includes('ahora SÍ se descuenta')); ok(lg,'queda en el registro');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(fail?'❌ t856':'✅ t856'); })();
