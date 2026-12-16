// v1748 · chequera nueva SIN cargar: sigue el último cheque cargado; 📒 elegir chequera a mano cambia el N°
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(); T.chqras.push({id:'kv',cta:'Basa-G',ini:15453821,fin:15453870,tipo:'Diferido'},{id:'kw',cta:'Basa-G',ini:15421116,fin:15421165,tipo:'Diferido'});
   for(let i=0;i<39;i++) T.chq.push({id:'v'+i,cta:'Basa-G',num:String(15453821+i),monto:1000,prov:'X',f:'2026-06-01',em:'2026-05-01',reg:'2026-05-01T10:00:00.000Z',st:'pagado'});
   for(let i=0;i<7;i++) T.chq.push({id:'n'+i,cta:'Basa-G',num:String(15651071+i),monto:1000,prov:'Y',f:'2027-01-20',em:'2026-12-16',reg:'2026-12-16T20:2'+i+':00.000Z',st:'apagar'});
   window.__tes.open(); }); await p.waitForTimeout(1000);
 await p.evaluate(()=>{ const b=document.createElement('button'); b.dataset.tes='tab'; b.dataset.v='carga'; document.getElementById('tesoreria').appendChild(b); b.click(); }); await p.waitForTimeout(700);
 await p.evaluate(()=>{ const c=document.getElementById('tesNC'); c.value='Basa-G'; c.dispatchEvent(new Event('input',{bubbles:true})); c.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>document.getElementById('tesNN').value)==='15651078','sin la chequera nueva cargada, sigue el último cheque: 15651078');
 const opts = await p.evaluate(()=>{ const s=document.getElementById('tesKSel'); return s ? [...s.options].map(o=>o.text) : null; });
 ok(opts && opts[0].indexOf('Seguir el último cheque')>=0 && opts.length===3,'📒 Chequera: «Seguir el último cheque» + las 2 chequeras: '+JSON.stringify(opts));
 await p.selectOption('#tesKSel','kv'); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>document.getElementById('tesNN').value)==='15453860','elegir la vieja a mano → 15453860');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t880':'✅ t880'); await b.close(); process.exit(fail?1:0); })();
