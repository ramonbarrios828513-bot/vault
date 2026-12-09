// v1592 · 💰 capital para salarios: se carga (doble confirmación), baja con cada pagado, dice si alcanza y a quién le llega
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ const P=window.__pla.st(); P.cfg.capSal={}; try{ const T=window.__tes.st(); T.sal=(T.sal||[]).filter(x=>x.cta!=='BAÚL PRUEBA'); T.sal.push({cta:'BAÚL PRUEBA',f:'2026-12-08',m:45000000,monto:45000000,saldo:45000000}); }catch(e){} P.emps=[{id:'e1',cod:'F001',n:'PRUEBA UNO',sal:3044000,suc:'KM7',mod:'externo',sinHor:true,opt:{},days:{},con:{},pay:{'2026-11':{fac:{fr:1}}}},{id:'e2',cod:'F002',n:'PRUEBA DOS',sal:2000000,suc:'KM8',mod:'externo',sinHor:true,opt:{},days:{},con:{},pay:{'2026-11':{fac:{fr:1}}}}]; P.cur=P.cur||{}; P.cur.emp='e1'; P.cur.mon='2026-11'; window.__pla.open(); });
 await p.waitForTimeout(1500);
 const yes=async()=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); };
 await p.evaluate(()=>document.querySelector('[data-plh="pag"]').click()); await p.waitForTimeout(700);
 ok(await p.evaluate(()=>!!document.querySelector('#plCapM')),'campo para el capital');
 await p.fill('#plCapM','4000000'); await p.dispatchEvent('#plCapM','input'); ok((await p.inputValue('#plCapM'))==='4.000.000','pone los puntos de miles');
 await p.click('[data-cap="ok"]'); await yes(); await yes(); await p.waitForTimeout(600);
 const k1=await p.evaluate(()=>document.querySelector('.pl-capk').innerText.replace(/\n/g,' | ')); console.log(k1);
 const m1=await p.evaluate(()=>document.querySelector('.pl-capmsg').innerText); console.log('aviso:',m1); ok(/alcanza para 1 de 2/.test(m1)&&/faltan ₲ 1\.044\.000/.test(m1),'aviso: alcanza para 1 de 2 y cuánto falta');
 ok(/No alcanza/.test(k1)&&/faltan ₲ 1\.044\.000/.test(k1),'capital 4.000.000 para 5.044.000: no alcanza, faltan 1.044.000');
 const cov=await p.evaluate(()=>[...document.querySelectorAll('tr[data-pgid]')].map(t=>t.dataset.pgid+':'+(t.querySelector('.pl-capok')?'si':t.querySelector('.pl-capno')?'no':'-'))); console.log(cov.join(' '));
 ok(cov.includes('e1:si')&&cov.includes('e2:no'),'dice a quién le alcanza (orden de la lista)');
 await p.evaluate(()=>{ const P=window.__pla.st(), mon=P.cur.mon; P.cfg.ctlPago={[mon]:{}}; (P.emps||[]).forEach(E=>{ const su=String(E.suc||'SIN SUCURSAL').toUpperCase(); const S=P.cfg.ctlPago[mon][su]=P.cfg.ctlPago[mon][su]||{}; ['inv','caja','adel','cred','merma','canje','tarde','proc','gest','csr','cest','crec','fact'].forEach(k=>S[k]={st:'na'}); }); }); /* v1611: control completo */ await p.click('[data-pgm="1"][data-id="e1"]'); await yes(); await yes(); await p.waitForTimeout(700);
 const k2=await p.evaluate(()=>document.querySelector('.pl-capk').innerText.replace(/\n/g,' | ')); console.log(k2);
 ok(/Queda del capital \| ₲ 956\.000/.test(k2)&&/Pagado desde entonces \| ₲ 3\.044\.000/.test(k2),'al pagar, el capital baja (queda 956.000)');
 const h=await p.evaluate(()=>{ document.querySelector('[data-pgh]').click(); const fr=[...document.querySelectorAll('iframe')].pop(); return fr?(fr.srcdoc||fr.contentDocument.documentElement.outerHTML):''; });
 ok(/Capital:/.test(h)&&/Queda del capital/.test(h),'la hoja impresa muestra el capital y lo que queda');
 await p.click('[data-cap="del"]'); await yes(); await yes(); await p.waitForTimeout(600);
 ok(await p.evaluate(()=>!document.querySelector('.pl-capk')&&!!document.querySelector('.pl-capn')),'se puede quitar el capital (sin tocar pagos)');
 ok(await p.evaluate(()=>JSON.stringify(window.__pla.st().emps[0].pay).includes('"pg":true')),'el pago sigue marcado');
 const bb=await p.evaluate(()=>[...document.querySelectorAll('[data-cap="baul"]')].map(b=>b.innerText).join(' | ')); console.log('baul:',bb); ok(/BAÚL PRUEBA/.test(bb),'botón para traer el saldo del Baúl');
 if(/BAÚL PRUEBA/.test(bb)){ await p.click('[data-cap="baul"]'); ok((await p.inputValue('#plCapM')).replace(/\D/g,'')>0,'el saldo del Baúl pasa al campo: '+await p.inputValue('#plCapM')); }
 await p.click('[data-cap="bupd"][data-n="BAÚL PRUEBA"]'); await p.waitForSelector('.ask-ov .ask-in'); await p.fill('.ask-ov .ask-in','50.000.000'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); await yes(); await yes(); await p.waitForTimeout(700);
 const sb=await p.evaluate(()=>{ const S=window.__tes.saldo('BAÚL PRUEBA'); return S.m; }); ok(sb===50000000,'actualizar el saldo del Baúl desde la planilla lo guarda en tesorería ('+sb+')');
 ok((await p.inputValue('#plCapM')).replace(/\D/g,'')==='50000000','y lo pone en el campo de capital para guardar');
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
