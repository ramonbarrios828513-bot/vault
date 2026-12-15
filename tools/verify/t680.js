// v1433 · prueba de punta a punta con 🧪 stock de prueba por vencimiento: venta por presentación y vencimiento (cascada, aviso, abrir blíster, fracción libre) → cobro → factura → ajuste → inventario completo
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; }; const SH='/tmp/claude-0/e2e-';
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.pr=V.pr||{}; V.pr.barFree=true; V.inv=null; V.invH=[]; V.facC=[]; V.sales=[]; V.tabs.forEach(t=>t.lines=[]); V.cur=V.tabs[0].id; V.tabs[0].k='v'; V.stock={GS:{100000:20,50000:10,20000:10,10000:10,5000:10,2000:10,1000:10,500:20,100:20,50:20},BRL:{},USD:{}}; window.__vt.open(); });
 await p.waitForTimeout(1300);
 await p.evaluate(()=>document.querySelector('#ventas [data-vt="tvenc"]').click()); await p.waitForTimeout(500);
 const al=await p.evaluate(()=>document.body.innerText); ok(/Stock de prueba por vencimiento cargado/.test(al)&&/3 Caja/.test(al)&&/1 Blíster/.test(al),'🧪 carga 3 productos de prueba con stock por presentación y vencimiento');
 await p.screenshot({path:SH+'1-carga.png'}); await p.evaluate(()=>document.querySelectorAll('.ss-ov,.ask-ov,.vt-ss').forEach(o=>o.remove())); await p.keyboard.press('Escape'); await p.waitForTimeout(200);
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov').forEach(o=>{ if(!o.closest('#ventas')) o.remove(); }); });
 const B=await p.evaluate(()=>{ const V=window.__vt.st(); const r={}; ['dvA','dvB','dvC'].forEach(id=>{ r[id]=V.arts[id].bar[0]; (V.pres[id]||[]).forEach(q=>r[q.id]=q.bar); }); return r; });
 const scan=async(bar)=>{ await p.click('#vtQ'); await p.fill('#vtQ',bar); await p.keyboard.press('Enter'); await p.waitForTimeout(500); };
 const pick=async(i)=>{ await p.evaluate((i)=>document.querySelectorAll('[data-venpick] [data-venv]')[i].click(),i); await p.waitForTimeout(300); };
 const ptext=()=>p.evaluate(()=>{ const o=document.querySelector('[data-venpick]'); return o?o.innerText.replace(/\s+/g,' '):''; });
 // Kitadol caja: 3 vencimientos
 await scan(B.dvA); let t=await ptext(); ok(/3 vencimientos/.test(t)&&/vence primero/.test(t),'Kitadol caja: pide elegir entre 3 vencimientos de CAJA');
 await p.screenshot({path:SH+'2-elegir-venc.png'}); await pick(0);
 await scan(B.dvA); t=await ptext(); ok(/2 vencimientos/.test(t)||/vencimientos/.test(t),'la 2.ª caja: el vencimiento corto se agotó, quedan los otros: '+t.slice(0,140)); await pick(0);
 // tira: sus propios vencimientos
 await scan(B.dvAt); t=await ptext(); ok(/Tira/.test(t)&&/vencimientos/.test(t),'Kitadol tira: pide vencimiento de la TIRA (y ofrece abrir una caja de otra fecha)'); console.log('   tira:',t.slice(0,400)); await pick(1); await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(300);
 await scan(B.dvAf); ok(!(await p.$('[data-venpick]')),'Kitadol fracción: libre, no pregunta');
 // Amoxicilina caja: cajas + blíster
 await scan(B.dvBc); t=await ptext(); ok(/se abre 1 Blíster/.test(t),'Amoxicilina caja: ofrece abrir el blíster de otra fecha'); await p.screenshot({path:SH+'3-abrir-blister.png'});
 const iBl=await p.evaluate(()=>[...document.querySelectorAll('[data-venpick] [data-venv]')].findIndex(b=>/Blíster/.test(b.textContent))); await pick(iBl); await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(300);
 await scan(B.dvC); t=await ptext(); ok(/2 vencimientos/.test(t),'Alcohol: 2 vencimientos'); await pick(0);
 const lines=await p.evaluate(()=>{ const V=window.__vt.st(); const tt=V.tabs.find(x=>x.id===V.cur); return tt.lines.map(L=>L.aid+'/'+(L.pid||'caja')+'/'+(L.ven||'-')+'/'+L.q+(L.venSalto?'⚠️':'')).join(' | '); }); console.log('   renglones:',lines);
 ok((lines.match(/dvA\/caja/g)||[]).length===2&&/dvAt.*⚠️/.test(lines)&&/dvAf\/-/.test(lines)&&/dvBc.*⚠️/.test(lines),'renglones por presentación y vencimiento; los saltos marcados ⚠️');
 await p.screenshot({path:SH+'4-venta.png'});
 // cobro
 await p.evaluate(()=>{ const V=window.__vt.st(); const tt=V.tabs.find(x=>x.id===V.cur); tt.cat='sd'; tt.fp='ef'; window.__vt.open(); }); await p.waitForTimeout(1200); await p.evaluate(()=>{ window.__vtAut=(w,d,cb)=>cb('Encargada prueba (encargado)'); });
 await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(400); await p.evaluate(()=>{ const i=document.querySelector('.vt-ov [data-rqn="100000"]'); i.value='1'; i.dispatchEvent(new Event('input',{bubbles:true})); const j=document.querySelector('.vt-ov [data-rqn="50000"]'); j.value='1'; j.dispatchEvent(new Event('input',{bubbles:true})); }); await p.waitForTimeout(300);
 await p.click('.vt-ov [data-vp="ok"]'); await p.waitForTimeout(400); console.log('   OV:', await p.evaluate(()=>[...document.querySelectorAll('.vt-ov,.ask-ov,.vt-aut,.ss-ov')].map(o=>o.className+': '+o.innerText.replace(/\s+/g,' ').slice(-700)).join(' || '))); await p.evaluate(()=>{ const v=document.querySelector('[data-vok]'); if(v) v.click(); }); await p.waitForTimeout(600);
 const after=await p.evaluate(()=>({A:window.__ven.sum('dvA'),B:window.__ven.sum('dvB'),C:window.__ven.sum('dvC'),n:window.__vt.st().sales.length}));
 console.log('   después de cobrar:',JSON.stringify(after));
 ok(after.n===1&&/^4 Caja/.test(after.A)&&/^12 Caja x 20/.test(after.B)&&!/Blíster/.test(after.B)&&/^12 /.test(after.C),'al cobrar: Kitadol 4 cajas, Amoxicilina sin blíster (se abrió: quedan sus cajas), Alcohol 12');
 // factura y ajuste
 await p.evaluate(()=>window.__fc.open()); await p.waitForTimeout(300);
 await p.fill('#fcOv [data-fh="prov"]','Proveedor prueba'); await p.fill('#fcOv [data-fh="num"]','001-001-9999'); await p.fill('#fcQ',B.dvC); await p.press('#fcQ','Enter'); await p.waitForTimeout(300);
 await p.evaluate(()=>{ const tr=document.querySelector('#fcOv [data-fcr="0"]'); tr.querySelector('[data-fk="q"]').value='6'; const d=new Date(); d.setDate(d.getDate()+700); tr.querySelector('[data-fk="ven"]').value=d.toISOString().slice(0,10); tr.querySelector('[data-fk="ven"]').dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(200);
 await p.screenshot({path:SH+'5-factura.png'}); await p.click('#fcOv [data-fcok]'); await p.waitForTimeout(500);
 ok(/^18 /.test(await p.evaluate(()=>window.__ven.sum('dvC'))),'factura de compra: Alcohol sube a 18 con su nuevo vencimiento');
 await p.click('#fcOv [data-x]'); await p.waitForTimeout(200);
 // inventario
 await p.evaluate(()=>window.__inv.open()); await p.waitForTimeout(300); await p.click('#invOv [data-iv="abrir"]'); await p.waitForTimeout(300);
 await p.fill('#invQ','kitadol prueba'); await p.press('#invQ','Enter'); await p.waitForTimeout(400);
 await p.click('#invOv [data-ivcp="dvA|caja"]'); await p.waitForTimeout(400);
 ok((await p.getAttribute('[data-invc] [data-ivpres]','data-ivpres'))==='caja','inventario: copiar barra de la caja abre el conteo de CAJA');
 const d=(n)=>{ const x=new Date(); x.setDate(x.getDate()+n); return x.toISOString().slice(0,10); };
 await p.fill('[data-invc] [data-ivr="0"] [data-ivf="v"]',d(200)); await p.press('[data-invc] [data-ivr="0"] [data-ivf="v"]','Enter'); await p.waitForTimeout(150);
 ok((await p.evaluate(()=>document.activeElement&&document.activeElement.dataset.ivf))==='c','Enter en el vencimiento pasa a la cantidad');
 await p.keyboard.type('2'); await p.click('[data-invc] [data-ivadd]'); await p.waitForTimeout(150);
 await p.fill('[data-invc] [data-ivr="1"] [data-ivf="v"]',d(500)); await p.fill('[data-invc] [data-ivr="1"] [data-ivf="c"]','2'); await p.screenshot({path:SH+'6-conteo.png'}); await p.click('[data-invc] [data-ivok]'); await p.waitForTimeout(400);
 const iv=await p.evaluate(()=>({sum:window.__ven.sum('dvA'), dif:window.__inv.dif('dvA')})); console.log('   inventario Kitadol:',JSON.stringify(iv));
 ok(/^4 Caja · 2 Tira x 10 · 6 Fracción/.test(iv.sum)&&iv.dif===0,'conteo de cajas: las tiras y la fracción todavía no contadas CONSERVAN su stock (se puede seguir vendiendo) y la diferencia es solo de lo contado');
 await p.fill('#invQ',B.dvAt); await p.press('#invQ','Enter'); await p.waitForTimeout(300);
 await p.fill('[data-invc] [data-ivr="0"] [data-ivf="v"]',d(60)); await p.fill('[data-invc] [data-ivr="0"] [data-ivf="c"]','2'); await p.click('[data-invc] [data-ivok]'); await p.waitForTimeout(300);
 await p.fill('#invQ',B.dvAf); await p.press('#invQ','Enter'); await p.waitForTimeout(300);
 await p.fill('[data-invc] [data-ivr="0"] [data-ivf="c"]','6'); await p.click('[data-invc] [data-ivok]'); await p.waitForTimeout(300);
 const iv2=await p.evaluate(()=>({sum:window.__ven.sum('dvA'), dif:window.__inv.dif('dvA')})); console.log('   Kitadol con todo:',JSON.stringify(iv2));
 ok(/4 Caja · 2 Tira x 10 · 6 Fracción/.test(iv2.sum)&&iv2.dif===0,'con las 3 presentaciones contadas: 4 cajas, 2 tiras (fecha distinta) y 6 fracciones, sin diferencia');
 await p.fill('#invQ',B.dvBc); await p.press('#invQ','Enter'); await p.waitForTimeout(300); await p.fill('[data-invc] [data-ivr="0"] [data-ivf="v"]',d(250)); await p.fill('[data-invc] [data-ivr="0"] [data-ivf="c"]','12'); await p.click('[data-invc] [data-ivok]'); await p.waitForTimeout(300);
 await p.click('#invOv [data-iv="fin1"]'); await p.waitForTimeout(250); await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(400); await p.waitForTimeout(250); if (await p.$('.ask-ov [data-ak=yes], [data-cf=yes]')) await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(300);
 const ne=await p.innerText('#invOv'); ok(/AMOXICILINA[^—]*· Tira x 10/.test(ne)&&/ALCOHOL/.test(ne),'no encontrados: lista el Alcohol (no contado) y las TIRAS de Amoxicilina (presentación sin contar)');
 await p.fill('#invQ',B.dvAt); await p.press('#invQ','Enter'); await p.waitForTimeout(300); ok(/ya fue inventariado/.test(await p.evaluate(()=>document.getElementById('toast').textContent)),'la tira de Kitadol ya contada queda 🔒');
 await p.fill('#invQ',B.dvBt); await p.press('#invQ','Enter'); await p.waitForTimeout(300); ok(!!(await p.$('[data-invc]')),'la tira de Amoxicilina (sin contar) sí se puede cargar en no encontrados'); await p.click('[data-invc] [data-x]'); await p.waitForTimeout(200);
 await p.screenshot({path:SH+'7-no-encontrados.png'});
 await ok(await (async()=>{ await p.click('#invOv [data-iv="fin2"]'); await p.waitForTimeout(300); const t=await p.evaluate(()=>document.body.innerText); const bl=/Todavía no se puede pasar al COMPARATIVO/.test(t); await p.evaluate(()=>document.querySelectorAll('.vt-ov').forEach(x=>{ if(x.style.zIndex==='2147483600') x.remove(); })); return bl; })(),'con artículos sin cargar, NO deja pasar al comparativo'); for (let k=0;k<30;k++){ const nb=await p.$('#invOv [data-ivnf]'); if(!nb) break; await nb.click(); await p.waitForSelector('.ask-ov .ask-in'); await p.fill('.ask-ov .ask-in','buscado en depósito y góndolas'); await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(350); } await p.click('#invOv [data-iv="fin2"]'); await p.waitForTimeout(250); await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(400);
 await p.screenshot({path:SH+'8-comparativo.png'}); const cp=await p.innerText('#invOv'); ok(/ALCOHOL/.test(cp)&&/AMOXICILINA/.test(cp)&&!/KITADOL/.test(cp),'comparativo: solo los que tienen diferencia (Alcohol y las tiras de Amoxicilina); Kitadol sin diferencia no aparece');
 await p.click('#invOv [data-iv="cerrar"]'); await p.waitForTimeout(250); await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(600);
 ok((await p.evaluate(()=>window.__inv.hist().length))===1,'inventario cerrado y en el historial');
 // borrar prueba
 await p.evaluate(()=>{ document.querySelectorAll('#invOv').forEach(o=>o.remove()); }); await p.evaluate(()=>document.querySelector('#ventas [data-vt="tdel"]').click()); await p.waitForTimeout(250); await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>{ const V=window.__vt.st(); return !V.arts.dvA&&!V.lotes.dvA&&!V.pres.dvA; }),'🗑️ Borrar datos de prueba se lleva productos, presentaciones y lotes de prueba');
 ok(!errs.length,'sin errores '+errs.slice(0,3).join(' | '));
 await b.close(); process.exit(fail?1:0); })();
