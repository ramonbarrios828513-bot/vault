// v1384 · pago combinado en CUALQUIER orden: los billetes del efectivo se cargan aunque la tarjeta todavía no tenga monto; después la tarjeta toma «= lo que falta»
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__noBarVal=1; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.stock={GS:{1000:50,5000:20,10000:20},BRL:{},USD:{}}; V.vendAct='Ana'; const id='vamx1'; V.arts[id]={id,n:'Mix Prod',pvp:30000,costo:15000,u:1,grp:'General'}; V.pres[id]=[{id:'caja'}]; V.stk[id]=50; V.sold[id]=0; const t=V.tabs.find(x=>x.k==='v'); t.lines=[{aid:id,pid:'caja',pt:'caja',n:'Mix Prod',pvp:30000,cost:15000,uq:1,q:1,val:true,nodesc:true}]; V.cur=t.id; window.__vt.open(); });
 await p.waitForTimeout(400); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut').forEach(o=>o.remove()));
 await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600);
 await p.selectOption('[data-pf="0"]','cr'); await p.waitForTimeout(300); await p.click('[data-vp="addp"]'); await p.waitForTimeout(300);
 const n=await p.evaluate(()=>document.querySelectorAll('[data-pf]').length); if(n>1) { await p.selectOption('[data-pf="1"]','ef'); await p.waitForTimeout(300); }
 const r=await p.evaluate(()=>({grid:!!document.querySelector('[data-rqn="10000"]'), blk:/Primero cargá el monto/.test(document.body.innerText)})); ok(r.grid&&!r.blk,'con la tarjeta todavía SIN monto, el efectivo ya muestra el cuadro de billetes (no obliga el orden)');
 const inp=await p.$('[data-rqn="10000"]'); await inp.fill('1'); await inp.dispatchEvent('input'); await p.waitForTimeout(300);
 await p.click('[data-vp="resto"][data-i="0"]'); await p.waitForTimeout(400);
 const c=await p.evaluate(()=>document.body.innerText.match(/Pagado: ₲ [\d.]+ · (Falta|Vuelto)[^\n]*/)?.[0]||document.body.innerText.match(/Pagado[^\n]*/)?.[0]); ok(/Pagado: ₲ 30\.000/.test(c||''),'billetes ₲ 10.000 primero + tarjeta «= lo que falta» = ₲ 30.000 cubierto → '+c);
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
