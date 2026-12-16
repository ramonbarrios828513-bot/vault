// v1724 · Cheques propios adelantados: estado por cheque, primero los que faltan pagar y después los ya debitados, con totales separados
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ const T=window.__tes.st(), f=(x)=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'), H=f(new Date()), add=(n)=>{const d=new Date(); d.setDate(d.getDate()+n); return f(d);};
  T.chq.push({id:'a1',prov:'PRESTAMO RAMON/DLK',cta:'Basa-G',num:'15603580',monto:30000000,co:H,st:'pag',fdeb:H,conc:{f:H,at:new Date().toISOString(),vis:'banco'},adv:{rec:28650000,ent:'continental',f:add(-48)}});
  T.chq.push({id:'a2',prov:'PRESTAMO RAMON/DLK',cta:'Basa-G',num:'15603603',monto:25000000,co:add(9),st:'pend',adv:{rec:23985000,ent:'continental',f:add(-20)}});
  window.__tes.ui.tab='dsc'; window.__tes.open(); });
 await p.waitForTimeout(1300);
 const t=await p.evaluate(()=>{ const h=[...document.querySelectorAll('#tesoreria .tes-sec')].find(x=>/Cheques propios adelantados/.test(x.innerText)); return h?h.innerText.replace(/\s+/g,' '):''; });
 ok(/Falta cubrir en el banco 25\.000\.000/i.test(t),'falta cubrir solo lo pendiente (25.000.000)');
 ok(/Ya debitados 30\.000\.000/i.test(t),'ya debitados 30.000.000');
 ok(t.indexOf('15603603')<t.indexOf('15603580')&&/FALTAN PAGAR/i.test(t)&&/YA DEBITADOS ·/i.test(t)&&/✅ Debitado/.test(t),'primero los pendientes, después los debitados con su estado');
 ok(await p.evaluate(()=>{ const r=document.querySelector('#tesoreria tr.adv-pg'); return !!r&&getComputedStyle(r.querySelector('td')).backgroundColor==='rgb(22, 101, 52)'; }),'la fila debitada va toda en verde');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'sin desborde horizontal');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t864':'✅ t864'); })();
