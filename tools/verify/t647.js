// v1373 · ficha muestra stock REAL (no devuelve lo vendido al guardar) · 📊 Movimientos: ventas solas, entradas/salidas con tipo, motivo y PIN, posible entrada pendiente
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ window.__vtAut=(w,pre,d)=>d('Ana PIN'); window.__fichas.open(); }); await p.waitForTimeout(600);
 const F=async(sel,v)=>{ await p.fill('.ico-ov '+sel,v); await p.keyboard.press('Tab'); await p.waitForTimeout(350); };
 await p.evaluate(()=>document.querySelector('#fichasMod [data-an]').click()); await p.waitForTimeout(600);
 await F('[data-ar="n"]','Mov Prueba'); await F('[data-ar="pa"]','X 1 mg'); await F('[data-ar="pvp"]','10000'); await F('[data-ar="costo"]','6000'); await F('[data-ar="stk0"]','100');
 await p.evaluate(()=>[...document.querySelectorAll('.ico-ov')].pop().querySelector('[data-ok]').click()); await p.waitForTimeout(800);
 const id=await p.evaluate(()=>{ const V=window.__vt.st(); const id=Object.keys(V.arts).find(i=>V.arts[i].n==='Mov Prueba'); V.sold[id]=31; V.sales.push({t:Date.now(),num:9,tab:'Venta 1',vend:'Emilce',cli:'Juan Pérez',lines:[{aid:id,q:1,uq:20,pt:'caja',pid:'caja',n:'Mov Prueba - Caja x20'},{aid:id,q:1,uq:10,pt:'tab',pid:'ptab',n:'Mov Prueba - Tira x10'},{aid:id,q:1,uq:1,pt:'fr',pid:'pfr',n:'Mov Prueba - Fracción'}]}); return id; });
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov').forEach(o=>o.remove()); window.__fichas.open(); }); await p.waitForTimeout(500);
 await p.evaluate(id=>document.querySelector('#fichasMod [data-ae="'+id+'"]').click(),id); await p.waitForTimeout(600);
 const campo=await p.evaluate(()=>[...document.querySelectorAll('.ico-ov')].pop().querySelector('[data-ar="stk0"]').value); ok(campo==='69','la ficha muestra el stock real después de vender 31 de 100 → '+campo);
 await p.evaluate(()=>[...document.querySelectorAll('.ico-ov')].pop().querySelector('[data-ok]').click()); await p.waitForTimeout(800);
 ok(await p.evaluate(id=>window.__vt.stk(id),id)===69,'guardar la ficha sin tocar NO devuelve lo vendido (sigue en 69)');
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov').forEach(o=>o.remove()); window.__fichas.open(); }); await p.waitForTimeout(500);
 ok(await p.evaluate(id=>!!document.querySelector('#fichasMod [data-amv="'+id+'"]'),id),'botón 📊 Movimientos en la ficha');
 await p.evaluate(id=>document.querySelector('#fichasMod [data-amv="'+id+'"]').click(),id); await p.waitForTimeout(500);
 let t=await p.evaluate(()=>document.querySelector('.smv').innerText); ok(/Venta/.test(t)&&/Ticket N.º 9/.test(t)&&/−20/.test(t)&&/−10/.test(t)&&/−1\b/.test(t)&&/Stock inicial/.test(t),'la venta aparece sola: −20 caja, −10 tira, −1 fracción, y el stock inicial');
 // salida por vencido sin motivo → no deja
 await p.click('.smv [data-mvn="out"]'); await p.waitForTimeout(300);
 await p.selectOption('.ico-ov:last-of-type [data-mf="k"]','venc'); await p.fill('.ico-ov:last-of-type [data-mf="q"]','5'); await p.click('.ico-ov:last-of-type [data-mf="ok"]'); await p.waitForTimeout(300);
 ok(/motivo/.test(await p.evaluate(()=>document.querySelector('.ico-ov:last-of-type [data-mf="msg"]').textContent)),'merma por vencido pide el motivo');
 await p.fill('.ico-ov:last-of-type [data-mf="obs"]','vencido 10/2026'); await p.click('.ico-ov:last-of-type [data-mf="ok"]'); await p.waitForTimeout(500);
 ok(await p.evaluate(id=>window.__vt.stk(id),id)===64,'⌛ merma 5 → stock 64');
 // entrada compra 1 caja (20)
 await p.click('.smv [data-mvn="in"]'); await p.waitForTimeout(300); await p.selectOption('.ico-ov:last-of-type [data-mf="k"]','compra'); await p.fill('.ico-ov:last-of-type [data-mf="q"]','1'); /* v15xx: la compra pide fecha de vencimiento */ await p.evaluate(()=>{ const v=document.querySelector('.ico-ov:last-of-type [data-mf="ven"]'); if(v){ v.value=v.type==='month'?'2028-06':'2028-06-30'; v.dispatchEvent(new Event('input',{bubbles:true})); v.dispatchEvent(new Event('change',{bubbles:true})); } });
 const eq=await p.evaluate(()=>document.querySelector('.ico-ov:last-of-type [data-mf="eq"]').textContent); await p.click('.ico-ov:last-of-type [data-mf="ok"]'); await p.waitForTimeout(500);
 const s2=await p.evaluate(id=>window.__vt.stk(id),id); ok(s2===65||s2===84,'🛒 compra de 1 (primera presentación) → stock '+s2+' · '+eq);
 // posible entrada
 await p.click('.smv [data-mvn="in"]'); await p.waitForTimeout(300); await p.selectOption('.ico-ov:last-of-type [data-mf="k"]','pos'); await p.fill('.ico-ov:last-of-type [data-mf="q"]','3'); await p.click('.ico-ov:last-of-type [data-mf="ok"]'); await p.waitForTimeout(500);
 ok(await p.evaluate(id=>window.__vt.stk(id),id)===s2,'⏳ posible entrada no suma todavía');
 await p.click('.smv [data-mvok]'); await p.waitForTimeout(500); const s3=await p.evaluate(id=>window.__vt.stk(id),id); ok(s3>s2,'✅ Llegó → suma ('+s2+' → '+s3+')');
 t=await p.evaluate(()=>document.querySelector('.smv').innerText); ok(/Merma · vencido/.test(t)&&/vencido 10\/2026/.test(t)&&/Ana PIN/.test(t),'queda el tipo, el motivo y quién (PIN)');
 const rows=await p.evaluate(id=>window.__smv.rows(id),id); ok(rows[rows.length-1].saldo===s3,'el saldo de la última fila = stock actual');
 await p.click('.smv [data-mvf="mer"]'); await p.waitForTimeout(300); t=await p.evaluate(()=>document.querySelector('.smv').innerText); ok(/vencido/.test(t)&&!/Ticket/.test(t),'filtro 🚨 Mermas');
 await p.click('.smv [data-mvf="all"]'); await p.waitForTimeout(300);
 t=await p.evaluate(()=>document.querySelector('.smv').innerText); ok(/Había/.test(t)&&/Queda/.test(t)&&/Juan Pérez/.test(t)&&/Emilce/.test(t)&&/Vendido por 💊 Tira/.test(t),'cada fila: había / queda, cliente y quién vendió; resumen vendido por Tira');
 const r2=await p.evaluate(id=>window.__smv.rows(id),id); const v=r2.filter(r=>r.k==='venta'); ok(v.every(r=>r.antes-r.q===r.saldo),'en cada venta: había − vendido = queda '+v.map(r=>r.antes+'−'+r.q+'='+r.saldo).join(' · '));
 await p.click('.smv [data-mvr="tab"]'); await p.waitForTimeout(300); t=await p.evaluate(()=>[...document.querySelectorAll('.smv tr')].slice(1).map(r=>r.innerText).join('|')); ok(/Tira/.test(t)&&!/Fracción ·/.test(t)&&!/Caja ·/.test(t),'filtro 💊 Tira muestra solo las tiras');
 await p.click('.smv [data-mvr="all"]'); await p.waitForTimeout(300); await p.click('.smv button.smv-ch[data-mvf="venc"]'); await p.waitForTimeout(300); t=await p.evaluate(()=>[...document.querySelectorAll('.smv tr')].slice(1).map(r=>r.innerText).join('|')); ok(/vencido/.test(t)&&!/Ticket/.test(t)&&!/Compra/.test(t),'tocar «Merma · vencido» muestra solo ese tipo');
 await p.click('.smv [data-mvf="all"]'); await p.waitForTimeout(300);
 await p.evaluate(id=>{ const V=window.__vt.st(); V.sales.push({t:Date.now()+1000,num:13,tab:'Venta 1',vend:'Emilce',cli:'Gisele',lines:[{aid:id,q:5,uq:20,pt:'caja',pid:'caja',n:'Mov Prueba - Caja x20'}]}); V.sold[id]=(V.sold[id]||0)+100; document.querySelectorAll('.smv').forEach(o=>o.remove()); window.__smv.list(id); },id); await p.waitForTimeout(400);
 const neg=await p.evaluate(()=>{ const r=document.querySelector('.smv tr:nth-child(2)'); return r?r.innerText:''; }); ok(/FALTAN 32/.test(neg)&&/68/.test(neg),'vendiendo más de lo que hay: «Había 68 · Sale 100 · Queda ⚠️ FALTAN 32» → '+neg.replace(/\s+/g,' '));
 await p.screenshot({path:'/tmp/claude-0/smv.png'});
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
