// v1392 · 💱 cotización = lo que COMPRA el banco menos el margen (10 %) · efectivo en ₲ + US$ + R$ juntos (cualquier orden) cobra precio de EFECTIVO
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__noBarVal=1; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.stock={GS:{1000:50,5000:20,10000:20,500:20,100:20,50:20},BRL:{},USD:{}}; V.vendAct='Ana'; delete V.pr.fx; const id='vafx1'; V.arts[id]={id,n:'FX Prod',pvp:60000,costo:30000,u:1,grp:'General'}; V.pres[id]=[{id:'caja'}]; V.stk[id]=50; V.sold[id]=0; const t=V.tabs.find(x=>x.k==='v'); t.lines=[{aid:id,pid:'caja',pt:'caja',n:'FX Prod',pvp:60000,cost:30000,uq:1,q:1,val:true,nodesc:true}]; t.t0=Date.now(); V.cur=t.id; window.__vt.open(); });
 await p.waitForTimeout(400); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut').forEach(o=>o.remove()));
 await p.click('#ventas [data-vt="rate"]'); await p.waitForTimeout(400);
 await p.fill('[data-fxb="USD"]','7200'); await p.dispatchEvent('[data-fxb="USD"]','input'); await p.fill('[data-fxb="BRL"]','1300'); await p.dispatchEvent('[data-fxb="BRL"]','input'); await p.waitForTimeout(200);
 const pv=await p.evaluate(()=>document.querySelector('[data-fxr="USD"]').textContent+' / '+document.querySelector('[data-fxr="BRL"]').textContent); await p.click('[data-fxok]'); await p.waitForTimeout(300);
 const R=await p.evaluate(()=>window.__vt.st().rate); ok(R.USD===6480&&R.BRL===1170,'banco compra US$ 7.200 y R$ 1.300 → con 10 % menos la caja recibe US$ ₲ 6.480 y R$ ₲ 1.170 (vista previa: '+pv+')');
 await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600);
 const hint=await p.evaluate(()=>document.querySelector('.ico-ov').innerText); const noBtn=await p.evaluate(()=>!document.querySelector('[data-vp="rec"]')); ok(/6\.480/.test(hint)&&/Dólares/.test(hint)&&/Reales/.test(hint)&&noBtn,'el cuadro de billetes ya trae ₲, US$ y R$ juntos (sin botón aparte) con la cotización de hoy');
 const set=async(k,v)=>{ const i=await p.$('[data-rqn="'+k+'"]'); await i.fill(v); await i.dispatchEvent('input'); await p.waitForTimeout(150); };
 const h2=await p.evaluate(()=>document.querySelector('.ico-ov').innerText); ok(/Euros/.test(h2)&&/Pesos argentinos/.test(h2),'también trae € euros y AR$ pesos argentinos'); await set('USD:5','1'); await set('BRL:10','1'); await set('10000','2'); await p.waitForTimeout(400);
 // 5×6480=32400 + 11700 + 20000 = 64100 → vuelto 4100
 const st=await p.evaluate(()=>(document.body.innerText.match(/Pagado[^\n]*/)||[''])[0]); ok(/64\.100/.test(st)&&/Vuelto ₲ 4\.100/.test(st),'US$ 5 + R$ 10 + ₲ 20.000 = ₲ 64.100 → vuelto ₲ 4.100 ('+st+')');
 await p.click('[data-vp="ok"]'); await p.waitForTimeout(900); for(let i=0;i<3;i++){ const x=await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ask-ov')].pop(); if(o){ const b=o.querySelector('[data-ak="yes"]'); if(b){ b.click(); return 1;} } return 0; }); if(!x) break; await p.waitForTimeout(400); }
 const sv=await p.evaluate(()=>{ const V=window.__vt.st(); const s=V.sales.slice(-1)[0]||{}; return {n:V.sales.length, usd:+((V.stock.USD||{})[5]||0), brl:+((V.stock.BRL||{})[10]||0), msg:(document.querySelector('[data-okmsg]')||{}).textContent||''}; }); ok(sv.n===1&&sv.usd===1&&sv.brl===1,'se procesa y los US$ 5 y R$ 10 entran a la caja '+JSON.stringify(sv));
 // agregar una moneda nueva (yen)
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove())); await p.click('#ventas [data-vt="rate"]'); await p.waitForTimeout(400); await p.evaluate(()=>document.querySelector('.ico-ov details').open=true);
 await p.fill('[data-mnc]','JPY'); await p.fill('[data-mns]','¥'); await p.fill('[data-mnn]','Yen japonés'); await p.fill('[data-mnd]','10000, 5000, 1000'); await p.click('[data-mnadd]'); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!document.querySelector('[data-fxb="JPY"]')),'se agrega una moneda nueva (Yen) y aparece en la cotización');
 await p.fill('[data-fxb="JPY"]','50'); await p.dispatchEvent('[data-fxb="JPY"]','input'); await p.click('[data-fxok]'); await p.waitForTimeout(300);
 await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.id===V.cur); t.lines=[{aid:'vafx1',pid:'caja',pt:'caja',n:'FX Prod',pvp:60000,cost:30000,uq:1,q:1,val:true,nodesc:true}]; t.mt=Date.now(); window.__vt.open(); }); await p.waitForTimeout(300); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut').forEach(o=>o.remove())); await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600);
 ok(await p.evaluate(()=>!!document.querySelector('[data-rqn="JPY:10000"]')),'el yen aparece en el cuadro de cobro con sus billetes');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
