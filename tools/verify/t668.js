// v1417 · 🛡️ choques entre equivalentes: en la orden (filtro + aviso) y en la consulta rápida (panel «Antes de negociar», ⭐ uno priorizado por grupo)
const setup=require("./rvlib.js");
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768}});
 await p.evaluate(()=>{ window.__vt.open(); }); await p.waitForTimeout(300);
 await p.evaluate(async()=>{ const wb=await (await fetch('/mig.json')).json(); window.__fichas.mig(wb); }); await p.waitForTimeout(1500);
 await p.evaluate(()=>{ const g=document.querySelector('[data-impgo]'); g&&g.click(); }); await p.waitForTimeout(20000);
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov').forEach(o=>o.remove()); const v=document.getElementById('ventas'); if(v) v.hidden=true; window.__ar.open(); }); await p.waitForTimeout(2500);
 await p.evaluate(async()=>{ const b=[...document.querySelectorAll('#articulos .cp-b')].find(x=>/PREPARAR ORDEN/.test(x.textContent)); b.click(); await new Promise(r=>setTimeout(r,900)); const q=document.getElementById('plQ'); q.value='policlinica sa sr'; q.dispatchEvent(new Event('input')); await new Promise(r=>setTimeout(r,300)); document.querySelector('#plL [data-plp]').click(); });
 await p.waitForTimeout(5000);
 await p.evaluate(()=>{ const b=document.querySelector('#articulos [data-ng="view"][data-v="tab3"]'); b&&b.click(); }); await p.waitForTimeout(1500);

 let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
 await p.evaluate(()=>{ const b=document.querySelector('#articulos [data-ng="view"][data-v="flt"]'); b&&b.click(); }); await p.waitForTimeout(1500);
 const ids=await p.evaluate(()=>{ const A=window.__ar.st(); const rows=[...document.querySelectorAll('#articulos [data-ngfrow]')].map(r=>r.dataset.ngfrow); const a=rows[3]; const b=Object.keys(A.items).find(k=>!rows.includes(k)); const c=Object.keys(A.items).filter(k=>!rows.includes(k))[5];
   A.items[a].pa='IBUPROFENO'; A.items[a].conc='400 MG'; A.items[b].pa='Ibuprofeno'; A.items[b].conc='400mg'; A.items[c].pa='ibuprofeno'; A.items[c].conc='600 mg';
   const d=new Date(); const f=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
   A.negs['zzdeal']={id:'zzdeal',prov:'LABORATORIO OTRO SA',f:f,st:'oc',lines:[{id:b,n:A.items[b].n}],v:{[b]:{d1:'25'}},pol:{}};
   return {a,b,c,na:A.items[a].n,nb:A.items[b].n}; });
 await p.evaluate(()=>{ const b=document.querySelector('#articulos [data-ng="view"][data-v="flt"]'); b&&b.click(); }); await p.waitForTimeout(1200);
 const tx=await p.evaluate(()=>document.getElementById('articulos').innerText);
 ok(/Chocan con equivalente \(1\)/.test(tx),'la orden cuenta 1 producto que choca');
 await p.evaluate(()=>document.querySelector('#articulos [data-ng="fl"][data-v="ch"]').click()); await p.waitForTimeout(1200);
 const vis=await p.evaluate(()=>[...document.querySelectorAll('#articulos [data-ngfrow]')].map(r=>r.dataset.ngfrow));
 ok(vis.length===1&&vis[0]===ids.a,'filtro «⛔ Chocan» muestra solo el ibuprofeno 400');
 const hasB=await p.evaluate(()=>!!document.querySelector('#articulos [data-arsh]'));
 ok(hasB,'la fila tiene el aviso «⛔ Choca con equivalente»');
 if(hasB){ await p.evaluate(()=>document.querySelector('#articulos [data-arsh]').click()); await p.waitForTimeout(500);
  const sh=await p.evaluate(()=>document.getElementById('arShOv').innerText);
  ok(/CUIDADO/.test(sh)&&/LABORATORIO OTRO SA/.test(sh)&&/25/.test(sh),'al tocarlo explica: ya hay trato con LABORATORIO OTRO SA (25 %)');
  ok(/600/.test(sh),'muestra también el similar de 600 mg (🟡)');
  await p.evaluate(()=>document.querySelector('[data-arshx]').click()); }
 // consulta rápida
 await p.evaluate(()=>{ const x=document.querySelector('#articulos [data-ar="x"]'); }); 
 await p.evaluate(()=>{ AR_open=null; }); 
 await p.evaluate(async(id)=>{ const A=window.__ar.st(); document.querySelector('[data-cqopen]')? document.querySelector('[data-cqopen]').click() : null; },ids.a);
 const opened=await p.evaluate(()=>!!document.getElementById('cqOv'));
 if(!opened){ await p.evaluate(()=>{ const b=[...document.querySelectorAll('#articulos button')].find(x=>/Volver/.test(x.textContent)); b&&b.click(); }); await p.waitForTimeout(800); await p.evaluate(()=>{ const c=document.querySelector('[data-cqopen]'); c&&c.click(); }); }
 await p.waitForTimeout(1200);
 await p.evaluate(()=>{ const c=document.querySelector('[data-cqopen]'); c&&c.click(); }); await p.waitForTimeout(1500); const q=await p.$('#cqQ'); console.log('   cq input:',!!q); await p.evaluate(ids=>{ const A=window.__ar.st(); A.items[ids.a].pa='IBUPROFENO'; A.items[ids.a].conc='400 MG'; A.items[ids.b].pa='Ibuprofeno'; A.items[ids.b].conc='400mg'; A.items[ids.c].pa='ibuprofeno'; A.items[ids.c].conc='600 mg'; },ids); if(q){ await q.fill(ids.na); await p.waitForTimeout(1500); }
 const cq=await p.evaluate(()=>{ const o=document.getElementById('cqOv'); return o?o.innerText:''; });
 console.log('   CQ:',cq.slice(0,400).replace(/\n/g,' / ')); ok(/Antes de negociar/.test(cq)&&/CUIDADO/.test(cq),'🔎 Consulta rápida: panel «🛡️ Antes de negociar» con el choque');
 await p.evaluate(b=>{ const x=[...document.querySelectorAll('#cqOv [data-arprio]')].find(e=>e.dataset.arprio===b); x&&x.click(); },ids.b); await p.waitForTimeout(800);
 const pr=await p.evaluate(ids=>{ const A=window.__ar.st(); return [!!A.items[ids.a].prio,!!A.items[ids.b].prio]; },ids);
 ok(pr[1]&&!pr[0],'⭐ elegir el equivalente como priorizado');
 await p.evaluate(a=>{ const x=[...document.querySelectorAll('#cqOv [data-arprio]')].find(e=>e.dataset.arprio===a); x&&x.click(); },ids.a); await p.waitForTimeout(800);
 const pr2=await p.evaluate(ids=>{ const A=window.__ar.st(); return [!!A.items[ids.a].prio,!!A.items[ids.b].prio]; },ids);
 ok(pr2[0]&&!pr2[1],'⭐ solo uno por grupo: al elegir este, se le quita al otro');
 await p.screenshot({path:'/tmp/claude-0/shield.png'});
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
