// v1651: elegir cliente por C.I.: el encontrado va arriba, Enter lo elige y el cursor pasa a «Buscar producto»
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.clients=V.clients||[]; V.clients.push({id:'cq1',n:'CLIENTE PRUEBA',ci:'4164002',tel:'0981000000',cat:'cd'}); const t=V.tabs[0]; V.cur=t.id; t.lines=[]; delete t.cid; window.__vt.open(); });
 await p.waitForTimeout(600); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 const cb=await p.$('[data-vt="cli"]'); 
 await p.evaluate(()=>{ const x=[...document.querySelectorAll('#ventas button')].find(b=>/BUSCAR CLIENTE/i.test(b.textContent)); x.click(); }); await p.waitForTimeout(400);
 await p.keyboard.type('4164002'); await p.waitForTimeout(300);
 const first=await p.evaluate(()=>{ const li=document.querySelector('.vt-ov .vt-list .vt-li'); return li&&li.innerText; }); chk(/Enter para elegir/.test(first)&&/CLIENTE PRUEBA/.test(first),'cliente arriba '+first);
 await p.keyboard.press('Enter'); await p.waitForTimeout(600);
 const r=await p.evaluate(()=>{ const V=window.__vt.st(), t=V.tabs.find(x=>x.id===V.cur); return {cid:t.cid, ov:!!document.querySelector('.vt-ov [data-cq]'), foc:document.activeElement&&document.activeElement.id}; });
 chk(r.cid==='cq1','eligió con Enter '+JSON.stringify(r)); chk(!r.ov,'cerró'); chk(r.foc==='vtQ','cursor en Buscar producto');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
