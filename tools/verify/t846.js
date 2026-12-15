// v1700 · 🔴 FALTA DEPOSITAR HOY explícito: saldo 61.701.893 y cheques de hoy/atrasados 95.861.767 → falta 34.159.874 (Cheques a pagar, Saldos diarios, calendario)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for(const vp of [{width:1366,height:900},{width:390,height:844}]){ const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ const T=window.__tes.st(), h=new Date(), H=h.getFullYear()+'-'+String(h.getMonth()+1).padStart(2,'0')+'-'+String(h.getDate()).padStart(2,'0'); T.sal.push({cta:'Basa-G',f:H,h:'00:00',m:61701893}); T.chq.push({id:'a1',prov:'DISTRIMED',cta:'Basa-G',num:'1',monto:65861767,co:H,st:'pend',tipo:'Diferido'},{id:'a2',prov:'QUIMFA SA',cta:'Basa-G',num:'2',monto:30000000,co:H,st:'pend',tipo:'Diferido'}); window.__tes.ui.tab='apag'; window.__tes.open(); });
 await p.waitForTimeout(1500);
 const t1=await p.evaluate(()=>[...document.querySelectorAll('#tesoreria .tes-falta')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' | '));
 ok(/FALTA DEPOSITAR HOY ₲ 34\.159\.874/.test(t1),vp.width+' Cheques a pagar: '+t1.slice(0,80));
 await p.evaluate(()=>{ window.__tes.ui.tab='sal'; window.__tes.open(); }); await p.waitForTimeout(900);
 const t2=await p.evaluate(()=>[...document.querySelectorAll('#tesoreria .tes-falta')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' | '));
 ok(/34\.159\.874/.test(t2),vp.width+' Saldos diarios: '+t2.slice(0,80));
 if(vp.width>1000) await p.screenshot({path:'/tmp/claude-0/t846.png'});
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(fail?'❌ t846':'✅ t846'); })();
