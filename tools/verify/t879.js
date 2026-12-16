// v1747 · el N° de cheque sugerido sale de la chequera que estás usando ahora, no de una vieja con talones sueltos
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(); T.chqras.push({id:'kv',cta:'Basa-G',ini:15453821,fin:15453870,tipo:'Diferido'},{id:'kn',cta:'Basa-G',ini:15651071,fin:15651120,tipo:'Diferido'});
   for(let i=0;i<39;i++) T.chq.push({id:'v'+i,cta:'Basa-G',num:String(15453821+i),monto:1000,prov:'X',f:'2026-06-01',em:'2026-05-01',reg:'2026-05-01T10:00:00.000Z',st:'pagado'});
   for(let i=0;i<7;i++) T.chq.push({id:'n'+i,cta:'Basa-G',num:String(15651071+i),monto:1000,prov:'Y',f:'2027-01-20',em:'2026-12-16',reg:'2026-12-16T20:2'+i+':00.000Z',st:'apagar'});
   TES_UI_SET=1; window.__tes.open(); }); await p.waitForTimeout(1000);
 await p.evaluate(()=>{ const b=document.createElement('button'); b.dataset.tes='tab'; b.dataset.v='carga'; document.getElementById('tesoreria').appendChild(b); b.click(); }); await p.waitForTimeout(700);
 await p.evaluate(()=>{ const c=document.getElementById('tesNC'); c.value='Basa-G'; c.dispatchEvent(new Event('input',{bubbles:true})); c.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(500);
 const v = await p.evaluate(()=>document.getElementById('tesNN').value);
 ok(v==='15651078','sugiere 15651078 (la chequera nueva en uso), no 15453860 de la vieja: '+v);
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t879':'✅ t879'); await b.close(); process.exit(fail?1:0); })();
