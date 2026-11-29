// v1348 · 🔐 a favor / deuda chica se confirma con el PIN del VENDEDOR (planilla), con o sin cliente; sin cliente queda «a favor sin identificar»
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:740}});
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps=P.emps||[]; P.emps.push({id:'eA1',n:'Ana Vendedora',suc:'KM 7',pin:'4321'}); });
 const prep=async(cli,pvp)=>{ await p.evaluate(([cli,pvp])=>{ document.querySelectorAll('.vt-ov,.vt-aut').forEach(x=>x.remove()); window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.vendAct='Ana Vendedora'; V.stock={GS:{100000:5,50000:10,20000:15,10000:27,5000:17,2000:16,1000:48}}; V.pr.favTope=2000; V.pr.deuOn=true; V.pr.deuTope=2000; const t=V.tabs[0]; V.cur=t.id; t.cat='sd'; t.fp='ef'; t.lines=[{aid:'m1',n:'Prueba',q:1,pvp:pvp,uq:1,nodesc:true}]; if(cli){V.clients=V.clients||[]; if(!V.clients.find(x=>x.id==='cT1'))V.clients.push({id:'cT1',tel:'0981123456',n:'Cliente Prueba',ci:'1'}); t.cid='cT1'; t.cli='Cliente Prueba';} else {t.cid='';t.cli='';} window.__vt.open(); },[cli,pvp]); await p.waitForTimeout(300); await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600); };
 const n=()=>p.evaluate(()=>window.__vt.st().sales.length);
 // 1) sin cliente, 850 a favor
 await prep(false,18150); await p.click('.vt-ov [data-rqn="100000"]'); await p.keyboard.type('1'); await p.waitForTimeout(400);
 const n0=await n(); await p.click('.vt-ov [data-vp="ok"]'); await p.waitForTimeout(500);
 const m=await p.evaluate(()=>{ const o=document.querySelector('.vt-aut'); return o?{t:o.innerText.replace(/\s+/g,' '),sel:o.querySelector('[data-au="who"]').selectedOptions[0].textContent}:null; });
 console.log('   '+JSON.stringify(m&&m.t.slice(0,160)));
 ok(m&&/850/.test(m.t)&&/sin identificar/.test(m.t)&&/Ana Vendedora/.test(m.sel),'sin cliente: pide el PIN del vendedor (ya elegido) para dejar ₲ 850 a favor');
 await p.fill('.vt-aut [data-au="pin"]','1111'); await p.keyboard.press('Enter'); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>/incorrecto/.test(document.querySelector('.vt-aut [data-au="m"]').textContent))&&(await n())===n0,'PIN incorrecto: no procesa');
 await p.fill('.vt-aut [data-au="pin"]','4321'); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const V=window.__vt.st(), s=V.sales[V.sales.length-1]; return {n:V.sales.length, fav:s.fav, sin:s.sinCli, by:s.autBy, lst:(V.sinId||[]).slice(-1)[0], open:!!document.querySelector('.vt-ov [data-vub]')}; });
 console.log('   '+JSON.stringify(r));
 ok(r.n===n0+1&&r.fav===850&&r.sin===1&&/Ana Vendedora/.test(r.by)&&r.lst&&r.lst.fav===850&&!r.open,'con el PIN correcto: venta procesada y ₲ 850 «a favor sin identificar», con quién autorizó');
 // 1b) 🍬 ofrecer algo chico en vez de dejarlo a favor
 await prep(false,18150); await p.evaluate(()=>{ const V=window.__vt.st(); V.arts['dul1']={id:'dul1',n:'CARAMELO MENTA',pvp:500,u:1}; V.stk['dul1']=50; }); await p.click('.vt-ov [data-rqn="100000"]'); await p.keyboard.type('1'); await p.waitForTimeout(500);
 const dq=await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov.vt-ov')].pop(); return {t0:(o.textContent.match(/Preguntale[^]{0,120}/)||[''])[0], txt:/o se los cargamos a su Billetera Nissifarma/.test(o.textContent), btn:!!o.querySelector('[data-vp="vts"][data-aid="dul1"]')}; }); console.log('   '+JSON.stringify(dq)); ok(dq.txt&&dq.btn,'pregunta: ¿a su billetera o lleva algo chico? y ofrece el caramelo');
 await p.click('.vt-ov [data-vp="vts"][data-aid="dul1"]'); await p.waitForTimeout(500); const dl=await p.evaluate(()=>{ const V=window.__vt.st(), t=V.tabs.find(x=>x.id===V.cur), o=[...document.querySelectorAll('.ico-ov.vt-ov')].pop(); return !t.lines.some(l=>l.aid==='dul1') && /Vuelto en producto/.test(o.textContent); }); ok(dl,'un toque da el caramelo por el vuelto (vale aparte, no va en el ticket del cliente)');
 await p.evaluate(()=>document.querySelectorAll('.vt-ov,.vt-aut').forEach(x=>x.remove()));
 // 2) con cliente
 await p.evaluate(()=>{ window.__noAutoTk=false; window.__tkH=''; window.__nubeSP=()=>Promise.resolve('a'.repeat(64)); window.__nubeOp=async()=>true; window.__bil.warm(); const cT=window.__vt.st().clients.find(x=>x.id==='cT1'); if(cT) cT.tel='0981123456'; window.open=function(){ return { document:{ open(){}, write(h){ window.__tkH+=h; }, close(){} }, focus(){}, print(){} }; }; });
 await prep(true,18150); await p.click('.vt-ov [data-rqn="100000"]'); await p.keyboard.type('1'); await p.waitForTimeout(400);
 await p.click('.vt-ov [data-vp="ok"]'); await p.waitForTimeout(400); await p.fill('.vt-aut [data-au="pin"]','4321'); await p.click('.vt-aut [data-au="ok"]'); await p.waitForTimeout(800);
 const r2=await p.evaluate(()=>{ const V=window.__vt.st(), c=V.clients.find(x=>x.id==='cT1'); return {fav:c.favor, aut:(c.cta||[]).slice(-1)[0].aut}; });
 ok(r2.fav>=850&&/Ana/.test(r2.aut),'con cliente: los ₲ 850 van a su cuenta, anotado quién autorizó');
 const tk=await p.evaluate(()=>window.__tkH.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')); console.log(tk.slice(tk.indexOf('TOTAL'),tk.indexOf('Gracias')));
 ok(/Efectivo recibido 100\.000/.test(tk)&&/Vuelto entregado 81\.000/.test(tk)&&/BILLETERA VIRTUAL NISSIFARMA/.test(tk)&&/A favor \(vuelto que no llevó\) \+ 850/.test(tk)&&/Saldo de su billetera ₲ [\d.]+ a favor/.test(tk),'ticket: recibido, vuelto entregado y billetera Nissifarma con saldo');
 const th=await p.evaluate(()=>window.__tkH); ok(/id="bilQR"/.test(th)&&/qrcode\.min\.js/.test(th)&&/billetera\/index\.html#s=a{64}&k=/.test(th),'ticket con QR de la billetera del cliente'); ok(/wa\.me\/595981123456\?text=/.test(th),'botón para mandar el saldo por WhatsApp');
 // 3) deuda chica sin cliente
 await prep(false,51000); await p.click('.vt-ov [data-rqn="50000"]'); await p.keyboard.type('1'); await p.waitForTimeout(400);
 const r3=await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov.vt-ov')].pop(); return {deu:!!o.querySelector('[data-vp="deu"]'), vcr:!!o.querySelector('[data-vp="vcr"]'), vpo:!!o.querySelector('[data-vp="vpo"]')}; }); console.log('   '+JSON.stringify(r3));
 ok(!r3.deu&&r3.vcr&&r3.vpo,'v1358: sin cliente no se ofrece deuda (solo cliente que compra seguido); sí «a cargo del vendedor»');
 await p.evaluate(()=>document.querySelectorAll('.vt-ov,.vt-aut,.ask-ov,.ico-ov').forEach(x=>x.remove()));
 // 5) completa con QR
 await prep(false,51000); await p.click('.vt-ov [data-rqn="50000"]'); await p.keyboard.type('1'); await p.waitForTimeout(400); const n5=await n();
 await p.click('.vt-ov [data-vp="cmpqr"]'); await p.waitForTimeout(500); const f5=await p.evaluate(()=>[...document.querySelectorAll('.ico-ov.vt-ov')].pop().innerText.match(/Saldo que falta[^\n]*/)); for (const h of await p.$$('.ico-ov.vt-ov input[data-pr]')) { await h.fill('QR1'); await h.press('Tab'); } await p.waitForTimeout(300); console.log('   pr:', await p.evaluate(()=>[...document.querySelectorAll('.ico-ov.vt-ov input[data-pr]')].map(i=>i.dataset.pr+'='+i.value).join(','))); await p.click('.vt-ov [data-vp="ok"]'); await p.waitForTimeout(900);
 const r5=await p.evaluate(()=>{ const V=window.__vt.st(), s=V.sales[V.sales.length-1]; const o=[...document.querySelectorAll('.ico-ov.vt-ov')].pop(); return {n:V.sales.length, pays:s.pays.map(q=>q.fp+':'+q.m), deu:s.deu, ov:o?o.innerText.slice(0,300):''}; }); console.log('   '+JSON.stringify({f5,r5:{n:r5.n,pays:r5.pays}})); if(r5.n!==n5+1) console.log(r5.ov); ok(r5.n===n5+1&&r5.pays.some(x=>/^qr:1000$/.test(x))&&!r5.deu,'le faltan ₲ 1.000: completa con QR y se cobra todo (efectivo + QR)');
 await p.evaluate(()=>document.querySelectorAll('.vt-ov,.vt-aut,.ask-ov,.ico-ov').forEach(x=>x.remove()));
 // 4) el vendedor pone lo que falta
 await prep(false,51000); await p.click('.vt-ov [data-rqn="50000"]'); await p.keyboard.type('1'); await p.waitForTimeout(400); const n4=await n();
 await p.click('.vt-ov [data-vp="vpo"]'); await p.waitForTimeout(400); await p.click('.vt-ov [data-vp="ok"]'); await p.waitForTimeout(800);
 const r4=await p.evaluate(()=>{ const V=window.__vt.st(), s=V.sales[V.sales.length-1]; return {n:V.sales.length, vpo:s.vpo, by:s.vpoBy, deu:s.deu, aut:!!document.querySelector('.vt-aut')}; }); console.log('   '+JSON.stringify(r4)); ok(r4.n===n4+1&&r4.vpo===1000&&/Ana/.test(r4.by)&&!r4.deu,'el vendedor pone los ₲ 1.000: venta cobrada completa y anotado quién puso');
 ok(!errs.length,'sin errores '+errs.join(' | '));
 console.log('fallas '+fail); await b.close(); process.exit(fail?1:0); })();
