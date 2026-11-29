// v1378 · 🛵 delivery: sí o sí cobrar el envío o marcarlo GRATIS con motivo; si no, no pasa a venta ni cobra
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ window.__noBarVal=1; window.__vtAut=(w,pre,d)=>d('Encargado'); window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.vendAct='Ana'; const id='vadl1'; V.arts[id]={id,n:'Prod Delivery',pvp:10000,costo:6000,u:1,grp:'General'}; V.pres[id]=[{id:'caja'}]; V.stk[id]=50; V.sold[id]=0;
  let t=V.tabs.find(x=>x.k==='p'); t.lines=[{aid:id,pid:'caja',pt:'caja',n:'Prod Delivery',pvp:10000,cost:6000,uq:1,q:1,val:true}]; t.dlv=true; delete t.dlvFree; V.cur=t.id; window.__vt.open(); });
 await p.waitForTimeout(400); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 ok(/Falta decidir el envío/.test(await p.evaluate(()=>document.querySelector('#ventas').innerText)),'el presupuesto delivery avisa «⛔ Falta decidir el envío»');
 await p.click('#ventas [data-vt="avent"]'); await p.waitForTimeout(400);
 let r=await p.evaluate(()=>({k:(window.__vt.st().tabs.find(x=>x.id===window.__vt.st().cur)||{}).k, al:[...document.querySelectorAll('.ico-ov')].map(o=>o.innerText).join('|')})); ok(r.k==='p'&&/falta decidir el envío/i.test(r.al),'sin decidir el envío NO pasa a venta (ventana roja)');
 await p.evaluate(()=>document.querySelectorAll('.ico-ov').forEach(o=>o.remove()));
 await p.click('#ventas [data-vt="dlvfree"]'); await p.waitForTimeout(300); await p.click('[data-dfok]'); await p.waitForTimeout(200);
 ok(/Elegí el motivo/.test(await p.evaluate(()=>document.querySelector('[data-dfmsg]').textContent)),'gratis sin motivo no deja');
 await p.click('input[name="dfm"][value="0"]'); await p.click('[data-dfok]'); await p.waitForTimeout(500);
 r=await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.id===V.cur); return {f:t.dlvFree, L:t.lines.find(x=>x.aid==='dlv'), mv:V.movs.filter(m=>m.k==='dlvfree').length}; }); ok(r.f&&/no teníamos el producto/.test(r.f.mot)&&r.f.by==='Encargado'&&r.L&&r.L.pvp===0&&r.mv===1,'🎁 gratis con motivo y quién autorizó, renglón «Delivery GRATIS» en ₲ 0');
 await p.click('#ventas [data-vt="avent"]'); await p.waitForTimeout(500);
 r=await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.id===V.cur); return {k:t.k, dlv:t.dlv, f:!!t.dlvFree}; }); ok(r.k==='v'&&r.dlv&&r.f,'con la decisión tomada pasa a venta y lleva el delivery gratis');
 // venta delivery sin decisión → cobrar bloqueado
 await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.id===V.cur); delete t.dlvFree; t.lines=t.lines.filter(x=>x.aid!=='dlv'); window.__vt.open(); }); await p.waitForTimeout(300); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(400); ok(/falta decidir el envío/i.test(await p.evaluate(()=>[...document.querySelectorAll('.ico-ov')].map(o=>o.innerText).join('|'))),'venta delivery sin decidir el envío: no deja cobrar');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
