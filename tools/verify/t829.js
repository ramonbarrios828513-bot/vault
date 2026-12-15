// v1680: 🔫 el lector carga el producto aunque esté abierto «Clientes» (Enter con un código de barras) y aunque el cursor no esté en ningún campo
const setup=require('./rvlib.js');
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.pr=V.pr||{}; V.pr.barFree=true; V.sales=[]; V.tabs.forEach(t=>t.lines=[]); V.cur=V.tabs[0].id; V.tabs[0].k='v'; delete V.tabs[0].cid; V.stock={GS:{100000:20,50000:10,20000:10,10000:10,5000:10,2000:10,1000:10,500:20,100:20,50:20},BRL:{},USD:{}}; window.__vt.open(); });
 await p.waitForTimeout(1200); await p.evaluate(()=>document.querySelector('#ventas [data-vt="tvenc"]').click()); await p.waitForTimeout(500);
 await p.evaluate(()=>{ document.querySelectorAll('.ss-ov,.ask-ov,.vt-ss,.vt-aut').forEach(o=>o.remove()); document.querySelectorAll('.ico-ov').forEach(o=>o.remove()); }); await p.keyboard.press('Escape');
 const bar=await p.evaluate(()=>{ const V=window.__vt.st(); return V.arts.dvA.bar[0]; });
 let hits=0; const n=async()=>{ const r=await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.id===V.cur); const ov=[...document.querySelectorAll('.ico-ov')].some(o=>/De qué vencimiento sale/.test(o.innerText)); document.querySelectorAll('.ico-ov').forEach(o=>{ if(/De qué vencimiento sale/.test(o.innerText)) o.remove(); }); return t.lines.reduce((s,l)=>s+l.q,0)+(ov?1:0); }); hits+=r; await p.evaluate(()=>{ const V=window.__vt.st(); V.tabs.find(x=>x.id===V.cur).lines=[]; }); return hits; }; // llegar al producto = línea cargada o «¿De qué vencimiento sale?» (producto con vencimientos)
 // 1) con «Clientes» abierto
 await p.evaluate(()=>{ const x=[...document.querySelectorAll('#ventas button')].find(b=>/BUSCAR CLIENTE/i.test(b.textContent)); x.click(); }); await p.waitForTimeout(400);
 chk(await p.evaluate(()=>!!document.querySelector('.vt-ov [data-cq]')),'abrió Clientes');
 await p.keyboard.type(bar,{delay:5}); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
 chk(await n()===1,'cargó el producto desde Clientes'); chk(await p.evaluate(()=>!document.querySelector('.vt-ov [data-cq]')),'cerró Clientes');
 // 2) sin cursor en ningún campo
 await p.evaluate(()=>{ document.activeElement && document.activeElement.blur(); document.body.focus(); }); await p.waitForTimeout(200);
 await p.keyboard.type(bar,{delay:5}); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
 chk(await n()===2,'cargó con el cursor afuera (el lector siempre listo)');
 // 3) una C.I. de cliente sigue eligiendo cliente
 await p.evaluate(()=>{ const V=window.__vt.st(); V.clients=V.clients||[]; V.clients.push({id:'cq9',n:'CLIENTE LECTOR',ci:'5550123',tel:'0981',cat:'cd'}); });
 await p.evaluate(()=>{ const x=[...document.querySelectorAll('#ventas button')].find(b=>/BUSCAR CLIENTE/i.test(b.textContent)); x.click(); }); await p.waitForTimeout(400);
 await p.keyboard.type('5550123'); await p.waitForTimeout(200); await p.keyboard.press('Enter'); await p.waitForTimeout(500);
 chk(await p.evaluate(()=>{ const V=window.__vt.st(); return V.tabs.find(x=>x.id===V.cur).cid==='cq9'; }),'la cédula sigue eligiendo al cliente'); chk(await n()===2,'sin cargar de más');
 chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t829 '+vp.width:'❌ t829 '+vp.width); await b.close(); } })();
