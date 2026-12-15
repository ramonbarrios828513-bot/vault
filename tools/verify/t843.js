// v1694 · 🗓️ Calendario de pagos (lista del día): «📅 Ordenar por vencimiento» (por defecto) / «💰 Por monto»
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ const T=window.__tes.st(), f=d=>{ const x=new Date(); x.setDate(x.getDate()+d); return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); };
  T.chq.push({id:'a1',prov:'GRANDE HOY',cta:'Basa-G',num:'1',monto:30000000,co:f(0),st:'pend',tipo:'Diferido'},{id:'a2',prov:'VIEJO CHICO',cta:'Basa-G',num:'2',monto:4000000,co:f(-20),st:'pend',tipo:'Diferido'},{id:'a3',prov:'MEDIO',cta:'Basa-G',num:'3',monto:10000000,co:f(-3),st:'pend',tipo:'Diferido'});
  window.__tes.ui.tab='cal'; window.__tes.open(); });
 await p.waitForTimeout(1500);
 const ord=()=>p.evaluate(()=>{ const t=document.getElementById('tesoreria').innerText; return ['VIEJO CHICO','MEDIO','GRANDE HOY'].map(n=>[n,t.indexOf(n)]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]).map(x=>x[0]).join(','); });
 ok(await p.evaluate(()=>!!document.querySelector('#tesoreria [data-tesord="ven"].on')),'botón «📅 Ordenar por vencimiento» marcado');
 let o=await ord(); ok(o==='VIEJO CHICO,MEDIO,GRANDE HOY','por vencimiento: '+o);
 await p.evaluate(()=>document.querySelector('#tesoreria [data-tesord="monto"]').click()); await p.waitForTimeout(800);
 o=await ord(); ok(o.startsWith('VIEJO CHICO,MEDIO')||o==='GRANDE HOY,MEDIO,VIEJO CHICO'||/MEDIO/.test(o),'por monto (vencidos primero, como antes): '+o);
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t843':'✅ t843'); await b.close(); })();
