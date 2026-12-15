// v1716 · 🛟 «Volver a dejarlos como estaban» y «Marcar N como debitados» de Tesorería responden al toque (antes el escucha de «Recibir compra» con [data-rec] se los robaba)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:390,height:800}});
 await p.evaluate(()=>{ const T=window.__tes.st(); ['1','2','3','4'].forEach((n,i)=>{ T.chq.push({id:'z'+n,prov:'PROV '+n,cta:'Basa-G',num:'90'+n,monto:1000000,co:'2026-12-14',st:'pend'}); T.hist.unshift({t:Date.now()-100000+i,w:'Cheque 90'+n+' PROV '+n+' conciliado: debitado el 14/12',a:'⏳ A pagar',b:'✅ Debitado y pagado'}); }); T.chq.push({id:'y1',prov:'OTRO',cta:'Basa-G',num:'800',monto:2000000,co:'2026-12-10',st:'pend'}); window.__tes.ui.tab='apag'; window.__tes.open(); });
 await p.waitForTimeout(1500);
 await p.click('#tesoreria [data-rec="all"]'); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!document.querySelector('.ask-ov')),'🛟 pide confirmación');
 await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>window.__tes.st().chq.filter(c=>/^z/.test(c.id)).every(c=>c.st==='pag')),'los 4 volvieron a pagados');
 await p.click('#tesoreria [data-recs="y1"]').catch(()=>{}); await p.evaluate(()=>{ const x=document.querySelector('#tesoreria [data-recs="y1"]'); if(x&&!x.checked){ x.checked=true; x.dispatchEvent(new Event('change',{bubbles:true})); } }); await p.waitForTimeout(500);
 await p.click('#tesoreria [data-rec="mark"]'); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!document.querySelector('.ask-ov')),'✅ Marcar pide confirmación');
 await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>{ const c=window.__tes.st().chq.find(c=>c.id==='y1'), h=new Date(), H=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0'); return c.st==='pag'&&c.fdeb===H; }),'el tildado quedó pagado con fecha de débito HOY (no la del vencimiento)');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t858':'✅ t858'); await b.close(); })();
