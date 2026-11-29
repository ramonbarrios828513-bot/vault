// v1364 · pasar la barra del producto de vuelto: se carga con la cantidad que cubre (7 × ₲ 50 = ₲ 350), validado, sin Enter; queda listo para procesar la venta y se factura
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1200,height:900}});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=false; V.sales=[]; V.movs=[]; V.vendAct='Ana'; V.pr=V.pr||{}; Object.assign(V.arts,{ m1:{id:'m1',n:'IBUPROFENO 400',pvp:2650,u:1} }); V.stk={}; V.sold={}; window.__vt.open(); });
 await p.waitForTimeout(300); await p.click('#ventas [data-vt="ini"]'); await p.waitForTimeout(300); await p.fill('.vt-cnt [data-vn="GS:1000"]','10'); await p.dispatchEvent('.vt-cnt [data-vn="GS:1000"]','change'); await p.waitForTimeout(200); await p.click('.vt-cnt [data-vc="ok"]'); await p.waitForTimeout(500);
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 await p.evaluate(()=>{ const V=window.__vt.st(), t=V.tabs[0]; V.cur=t.id; t.cat='sd'; t.fp='ef'; t.lines=[{aid:'m1',n:'IBUPROFENO 400',q:1,pvp:2650,uq:1,nodesc:true,val:true}]; window.__vt.open(); });
 await p.waitForTimeout(300); await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600);
 await p.fill('.vt-ov [data-rqn="1000"]','3'); await p.dispatchEvent('.vt-ov [data-rqn="1000"]','input'); await p.waitForTimeout(800);
 const bar=await p.evaluate(()=>window.__vt.st().arts.vtz1.bar[0]); await p.fill('.vt-ov [data-vtq]', bar); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const V=window.__vt.st(), o=[...document.querySelectorAll('.vt-ov')].pop(); return { tx:o.innerText, foc:document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.vp:'' }; });
 ok(!/Falta ₲ 350 de vuelto/.test(r.tx)&&/PRUEBA CARAMELO/.test(r.tx),'al pasar la barra se carga solo y ya no falta vuelto');
 ok(/× 7|7 ×|x 7/.test(r.tx)||/₲ 350/.test(r.tx),'cantidad que cubre: 7 × ₲ 50 = ₲ 350');
 ok(r.foc==='ok','queda listo: el foco está en ✅ procesar la venta ('+r.foc+')');
 await p.keyboard.press('Enter'); await p.waitForTimeout(900); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>{ const y=o.querySelector('[data-ak="yes"]'); if(y) y.click(); })); await p.waitForTimeout(600);
 const s=await p.evaluate(()=>{ const V=window.__vt.st(); return JSON.stringify(V.sales.map(x=>({t:x.tab,tot:x.total,L:JSON.stringify(x.lines||x.items||x.L||'').slice(0,160)}))); }); ok(/"tot":2650/.test(s)&&/"tot":350/.test(s)&&/vtz1|PRUEBA CARAMELO/.test(s),'al procesar: se factura la venta (₲ 2.650) y el producto del vuelto aparte (₲ 350) '+s.slice(0,300));
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
