// v1681: la venta primero (ventanas, cliente, buscar producto, grilla) y abajo «🧰 Herramientas» por bloques; los botones siguen funcionando
const setup=require('./rvlib.js');
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.stock={GS:{100000:2},BRL:{},USD:{}}; window.__vt.open(); });
 await p.waitForTimeout(1200); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov,.ss-ov').forEach(o=>o.remove()));
 const r=await p.evaluate(()=>{ const a=document.getElementById('ventas'), card=a.querySelector('.vt-card'), tools=a.querySelector('.vt-tools'), q=a.querySelector('#vtQ'); const pos=x=>x?x.getBoundingClientRect().top+scrollY:-1; return { card:pos(card), tools:pos(tools), q:pos(q), blocks:[...a.querySelectorAll('.vt-blk > b')].map(x=>x.textContent), topBtns:[...a.querySelectorAll('.vt-top [data-vt]')].map(x=>x.dataset.vt), caja:!!a.querySelector('.vt-tools .vt-caja') }; });
 chk(r.card>0 && r.tools>r.card,'la venta arriba, herramientas abajo '+JSON.stringify(r)); chk(r.topBtns.join()==='x','arriba solo «Volver» '+r.topBtns); chk(r.caja,'caja abierta en Herramientas');
 chk(!r.blocks.includes('➕ Más'),'no queda nada suelto en «Más» '+r.blocks); chk(['💵 Caja del turno','🧾 Ventas y tickets','👥 Clientes y precios','📦 Artículos','🧪 Datos de prueba'].every(x=>r.blocks.includes(x)),'bloques '+r.blocks);
 await p.click('.vt-tools [data-vt="cli"]'); await p.waitForTimeout(500); chk(await p.evaluate(()=>/Clientes \(/.test((document.querySelector('.ico-ov')||{}).innerText||'')),'el botón Clientes sigue funcionando');
 await p.evaluate(()=>document.querySelectorAll('.ico-ov').forEach(o=>o.remove())); await p.evaluate(()=>{ window.scrollTo(0,0); const a=document.getElementById('ventas'); a.scrollTop=0; let e=a; while(e){ e.scrollTop=0; e=e.parentElement; } }); await p.screenshot({path:'/tmp/claude-0/vt830-'+vp.width+'.png'});
 chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t830 '+vp.width:'❌ t830 '+vp.width); await b.close(); } })();
