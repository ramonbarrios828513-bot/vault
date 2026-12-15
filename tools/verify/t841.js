// v1692 · 🗓️ Cheques a pagar: «Ordenar: 📅 Vencimiento» (el más viejo primero, por defecto) o «💰 Monto» (como antes)
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(), f=d=>{ const x=new Date(); x.setDate(x.getDate()+d); return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); };
  T.chq.push({id:'a1',prov:'GRANDE HOY',cta:'Basa-G',num:'1',monto:30000000,co:f(0),st:'pend',tipo:'Diferido'},{id:'a2',prov:'VIEJO CHICO',cta:'Basa-G',num:'2',monto:4000000,co:f(-20),st:'pend',tipo:'Diferido'},{id:'a3',prov:'MEDIO',cta:'Basa-G',num:'3',monto:10000000,co:f(-3),st:'pend',tipo:'Diferido'});
  window.__tes.ui.tab='apag'; window.__tes.open(); });
 await p.waitForTimeout(1500);
 const ord=()=>p.evaluate(()=>{ const t=[...document.querySelectorAll('#tesoreria .tes-t')].find(x=>/GRANDE HOY/.test(x.innerText)); return t?[...t.querySelectorAll('tr')].map(r=>(r.innerText.match(/GRANDE HOY|VIEJO CHICO|MEDIO/)||[''])[0]).filter(Boolean).join(','):''; });
 let o=await ord(); ok(o==='VIEJO CHICO,MEDIO,GRANDE HOY','por defecto ordena por vencimiento (más viejo primero): '+o);
 ok(await p.evaluate(()=>!!document.querySelector('#tesoreria [data-tesord="ven"].y')),'«📅 Vencimiento» marcado');
 await p.evaluate(()=>document.querySelector('#tesoreria [data-tesord="monto"]').click()); await p.waitForTimeout(700);
 o=await ord(); ok(o==='GRANDE HOY,MEDIO,VIEJO CHICO','«💰 Monto» ordena de mayor a menor: '+o);
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t841':'✅ t841'); await b.close(); })();
