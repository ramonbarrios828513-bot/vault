// v1381 · 🔒 venta cobrada = sellada (si vuelven los mismos productos a esa ventana se limpian solos y no se cobran dos veces) · otra ventana más nueva no se pisa
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__noBarVal=1; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.stock={GS:{1000:50,5000:20,10000:20},BRL:{},USD:{}}; V.vendAct='Ana'; const id='varp1'; V.arts[id]={id,n:'Rep Prod',pvp:10000,costo:6000,u:1,grp:'General'}; V.pres[id]=[{id:'caja'}]; V.stk[id]=50; V.sold[id]=0; const t=V.tabs.find(x=>x.k==='v'); t.lines=[{aid:id,pid:'caja',pt:'caja',n:'Rep Prod',pvp:10000,cost:6000,uq:1,q:1,val:true,nodesc:true}]; V.cur=t.id; window.__vt.open(); window.__tid=t.id; window.__old=JSON.parse(JSON.stringify(t.lines)); });
 await p.waitForTimeout(400); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut').forEach(o=>o.remove()));
 await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600); const inp=await p.$('[data-rqn="10000"]'); await inp.fill('1'); await inp.dispatchEvent('input'); await p.waitForTimeout(300); await p.click('[data-vp="ok"]'); await p.waitForTimeout(900);
 let r=await p.evaluate(()=>{ const V=window.__vt.st(); return {s:V.sales.length, l:V.tabs.find(x=>x.id===window.__tid).lines.length, pd:!!(V.paid&&V.paid[window.__tid])}; }); ok(r.s===1&&r.l===0&&r.pd,'al cobrar la ventana queda VACÍA y sellada '+JSON.stringify(r));
 // copia vieja vuelve a aparecer (otra ventana / guardado viejo)
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()); const V=window.__vt.st(); V.tabs.find(x=>x.id===window.__tid).lines=JSON.parse(JSON.stringify(window.__old)); });
 await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600);
 r=await p.evaluate(()=>{ const V=window.__vt.st(); return {s:V.sales.length, l:V.tabs.find(x=>x.id===window.__tid).lines.length, dlg:!!document.querySelector('[data-rqn]')}; }); ok(r.s===1&&r.l===0&&!r.dlg,'si vuelven los mismos productos ya cobrados: se limpian solos y NO se cobran dos veces '+JSON.stringify(r));
 // venta nueva igual en la misma ventana (cargada después) sí se puede
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()); const V=window.__vt.st(); const t=V.tabs.find(x=>x.id===window.__tid); t.lines=JSON.parse(JSON.stringify(window.__old)); t.mt=Date.now()+5; window.__vt.open(); }); await p.waitForTimeout(300); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut').forEach(o=>o.remove()));
 await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600); ok(await p.evaluate(()=>!!document.querySelector('[data-rqn]')),'una venta NUEVA (cargada después) con lo mismo sí se cobra');
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 // otra ventana guardó algo más nuevo
 r=await p.evaluate(()=>{ const V=window.__vt.st(); const rv=(+V.rev||0)+5; const cp=JSON.parse(JSON.stringify(V)); cp.rev=rv; cp.tabs.find(x=>x.id===window.__tid).lines=[]; cp.marca='otra'; localStorage.setItem('vt-caja1', JSON.stringify(cp)); localStorage.setItem('vt-caja1-rev', rv+':otraVentana'); V.tabs.find(x=>x.id===window.__tid).cli='VIEJO'; window.__vt.save ? window.__vt.save() : null; return 1; });
 await p.evaluate(()=>{ const t=document.querySelector('#ventas [data-vt="tab"]'); }); 
 r=await p.evaluate(()=>{ const s=JSON.parse(localStorage.getItem('vt-caja1')); return {m:s.marca, cli:(s.tabs.find(x=>x.id===window.__tid)||{}).cli}; }); ok(r.m==='otra'&&r.cli!=='VIEJO','una ventana vieja NO pisa lo que guardó otra ventana más nueva '+JSON.stringify(r));
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
