// v1650: ⚙️ configuración del dueño en la caja (vencimiento / barra sin PIN) · presupuesto: cómo pidió · copiar barra directo · tickets en pantalla sin impresora
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.stock={GS:{1000:10},BRL:{},USD:{}}; V.vendAct='Ana'; V.pr=V.pr||{}; delete V.pr.barLock; delete V.pr.venLibre; V.sales=V.sales||[]; V.sales.push({num:77,t:Date.now(),tab:'Venta 1',lines:[{n:'PRODUCTO X',q:1,u:5000,pvp:5000}],pays:[{fp:'ef',m:5000}],total:5000}); window.__plkAskOrig=window.__plkAsk; window.__plkAsk=(m,cb)=>cb(); window.__vt.open(); });
 await p.waitForTimeout(500); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 const owner=await p.evaluate(()=>!!(window.__acc&&window.__acc.owner()));
 if(!owner) await p.evaluate(()=>{ window.__acc=window.__acc||{}; window.__acc.owner=()=>true; });
 const btn=await p.evaluate(()=>{ const x=document.querySelector('[data-vt="dcfg"]'); return x&&x.textContent; }); chk(/Dueño: 📅 venc. con control · 📋 barra libre/.test(btn||''),'botón dueño '+btn);
 await p.click('[data-vt="dcfg"]'); await p.waitForTimeout(400); chk(/Configuración del dueño/.test(await p.evaluate(()=>document.querySelector('.ico-ov:last-of-type').innerText)),'abre config');
 await p.click('.ico-ov [data-dcf="ven"]'); await p.waitForTimeout(400); chk(await p.evaluate(()=>window.__vt.st().pr.venLibre===1),'vencimiento sin control');
 await p.click('.ico-ov [data-dcf="bar"]'); await p.waitForTimeout(400); chk(await p.evaluate(()=>window.__vt.st().pr.barLock===1),'barra con PIN');
 await p.click('.ico-ov [data-dcf="bar"]'); await p.waitForTimeout(400); chk(await p.evaluate(()=>!window.__vt.st().pr.barLock),'barra libre de nuevo');
 await p.click('.ico-ov [data-dcf="ven"]'); await p.waitForTimeout(400); chk(await p.evaluate(()=>!window.__vt.st().pr.venLibre),'vuelve control venc');
 await p.evaluate(()=>document.querySelectorAll('.ico-ov').forEach(o=>o.remove()));
 // tickets en pantalla
 chk(/Sin impresora de tickets/.test(await p.evaluate(()=>(document.querySelector('[data-vt="btprn"]')||{}).textContent||'')),'dice sin impresora');
 await p.click('[data-vt="tkls"]'); await p.waitForTimeout(400); await p.click('[data-tki="0"]'); await p.waitForTimeout(700);
 const tk=await p.evaluate(()=>{ const f=document.querySelector('.tk-fr'); return f? f.srcdoc:''; }); chk(/Ticket N.º 77/.test(tk)&&/PRODUCTO X/.test(tk),'ticket en pantalla');
 await p.evaluate(()=>document.querySelectorAll('.ico-ov').forEach(o=>o.remove()));
 // presupuesto: cómo pidió
 await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.k==='p'); V.cur=t.id; window.__vt.open(); }); await p.waitForTimeout(600); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 const chips=await p.evaluate(()=>[...document.querySelectorAll('.vt-can label')].map(l=>l.textContent.trim())); chk(chips.join('|')==='🟢 WhatsApp|📞 Llamada|💬 Mensaje|📘 Facebook|📸 Instagram|🏪 Presencial','chips '+chips.join('|'));
 await p.click('.vt-can label:nth-of-type(5)'); await p.waitForTimeout(400); chk(await p.evaluate(()=>{ const V=window.__vt.st(); return V.tabs.find(x=>x.id===V.cur).canal; })==='ig','guarda instagram');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
