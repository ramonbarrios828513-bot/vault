// v1730 · 🛡️ seguridad de las sucursales: bitácora encadenada y firmada, avisos, clave del aparato (firma ventas), anexar con QR (vence, misma red, firmado), horario por sucursal, huella en la clave del encargado, doble control del inventario y la guía
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
const clr=(p)=>p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.ss-ov,.vt-aut').forEach(o=>o.remove()));
const reg=async(p,v)=>{ await p.evaluate(()=>document.querySelector('[data-vdev]').click()); await p.waitForTimeout(300); await p.evaluate((v)=>{ const r=[...document.querySelectorAll('#vsRegOv input[name="vsr"]')].find(x=>x.value===v); r.checked=true; document.querySelector('#vsRegOv [data-vr="ok"]').click(); },v); await p.waitForTimeout(500); };
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ window.__vsStrict=1; window.__vsTestKey='Dueño'; window.__vsTestIp='181.1.2.3'; try{localStorage.removeItem('vt-dev');localStorage.removeItem('seg-bio');}catch(e){} window.__vt.open(); const V=window.__vt.st(); V.sucs=[{n:'KM 7'},{n:'KM 8'},{n:'SANTA ANA'}]; V.obj=V.obj||{}; V.obj.suc=''; V.open=false; V.bit=[]; V.bitN=0; V.devReg={}; window.__vt.open(); });
 await p.waitForTimeout(800); await clr(p);
 await reg(p,'KM 8'); await p.evaluate(()=>window.__seg.chain()); await p.waitForTimeout(300);
 let r=await p.evaluate(()=>{ const V=window.__vt.st(), d=JSON.parse(localStorage.getItem('vt-dev')); return {e:V.bit[0], pk:V.devReg[d.id]&&V.devReg[d.id].pk, bar:document.getElementById('vtSucBar').innerText}; });
 ok(r.e&&r.e.k==='devreg'&&r.e.lv==='a'&&/^[0-9a-f]{64}$/.test(r.e.h)&&r.e.s&&r.pk&&r.pk.x,'registrar el aparato: queda en la bitácora con huella 🔗 y firma 🔏, y el aparato tiene su clave');
 ok(/Seguridad/i.test(r.bar)&&/🔔 1/.test(r.bar),'botón 🛡️ Seguridad con 🔔 1 aviso');
 await p.evaluate(()=>{ const s=document.querySelector('[data-vsuc]'); const o=[...s.options].find(x=>x.value==='KM 7'); o.disabled=false; s.value='KM 7'; s.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(400); await clr(p);
 ok(await p.evaluate(()=>window.__vt.st().bit.some(e=>e.k==='bloq'&&/KM 7/.test(e.txt)&&e.lv==='a')),'intento de usar KM 7 desde KM 8: queda el aviso');
 // bitácora
 await p.evaluate(()=>document.querySelector('[data-segop]').click()); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>/Intento de usar KM 7/.test(document.getElementById('segOv').innerText)&&!!document.querySelector('#segOv a[href^="https://wa.me/"]')),'panel abre en 🔔 Avisos con el intento y botón 📲 WhatsApp');
 await p.click('#segOv [data-sgt="bit"]'); await p.click('#segOv [data-sg="ver"]'); await p.waitForTimeout(800);
 ok(/Intacta/i.test(await p.innerText('#segOv [data-sgvr]')),'verificar: ✅ intacta');
 await p.evaluate(()=>{ window.__vt.st().bit[0].txt='lo cambié'; }); await p.click('#segOv [data-sg="ver"]'); await p.waitForTimeout(800);
 ok(/fue tocada/i.test(await p.innerText('#segOv [data-sgvr]')),'si alguien cambia una línea: ⚠️ fue tocada');
 await p.evaluate(()=>{ const V=window.__vt.st(); V.bit[0].txt=V.bit[0].txt; }); 
 // guía
 await p.click('#segOv [data-sgt="gu"]'); ok(/Primer día/i.test(await p.innerText('#segOv'))&&/Anexar con QR/i.test(await p.innerText('#segOv')),'📖 guía de uso en el panel');
 await p.click('#segOv [data-sg="x"]');
 // ventas firmadas
 r=await p.evaluate(async()=>{ const V=window.__vt.st(); V.sales=V.sales||[]; const s={num:991,t:Date.now(),suc:'KM 8',dev:'S02',total:15000,lines:[{n:'X',q:1,p:15000}]}; V.sales.push(s); await window.__seg.signSale(s); const a=await window.__seg.salesCheck(); s.total=1000; const c=await window.__seg.salesCheck(); return {a,c,sg:!!s.sg}; });
 ok(r.sg&&r.a.ok>=1&&r.a.bad===0&&r.c.bad===1,'venta firmada por el aparato; si se cambia el total después, la firma no coincide');
 // QR
 const Q=await p.evaluate(async()=>(await window.__seg.qr('Dueño')).url);
 ok(/#anx=/.test(Q),'QR: enlace para anexar');
 const raw=Q.split('#anx=')[1];
 await p.evaluate((raw)=>{ localStorage.removeItem('vt-dev'); window.__vsTestIp='10.0.0.9'; window.__seg.anx(raw); },raw); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>/no está en la red/.test(document.body.innerText)&&!localStorage.getItem('vt-dev')),'QR desde otra red: no anexa');
 await clr(p);
 await p.evaluate((raw)=>{ window.__vsTestIp='181.1.2.3'; window.__seg.anx(raw); },raw); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>/Anexar ESTE aparato/.test(document.body.innerText)),'QR en la misma red: pregunta antes de anexar');
 await p.evaluate(()=>document.querySelector('[data-sc="ok"]').click()); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>{ const d=JSON.parse(localStorage.getItem('vt-dev')||'null'); return d&&d.suc==='KM 8'&&/QR/.test(d.by); }),'anexado a KM 8 con el QR');
 await p.evaluate((raw)=>{ window.__seg.anx(raw); },raw); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>/ya se usó/.test(document.body.innerText)),'el mismo QR no se usa dos veces en el aparato');
 await clr(p);
 const bad2=raw.slice(0,20)+(raw[20]==='A'?'B':'A')+raw.slice(21);
 await p.evaluate((x)=>window.__seg.anx(x),bad2); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>/no se pudo leer|firma válida/.test(document.body.innerText)),'QR modificado: no se acepta'); await clr(p);
 // horario
 await p.evaluate(()=>{ const V=window.__vt.st(); V.pr.hor={'KM 8':{on:true,ab:'07:00',ci:'22:00'}}; V.horP={}; V.obj.suc='KM 8'; const d=new Date(); d.setHours(23,30,0,0); window.__segNow=d.getTime(); window.__vt.open(); }); await p.waitForTimeout(500); await clr(p);
 await p.evaluate(()=>{ const b=document.createElement('button'); b.dataset.vt='ini'; document.getElementById('ventas').appendChild(b); b.click(); }); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>/fuera de horario/.test(document.body.innerText)),'23:30 en KM 8 (07:00–22:00): abrir la caja pide habilitación');
 await p.evaluate(()=>document.querySelector('[data-sh="ab"]').click()); await p.waitForTimeout(400);
 r=await p.evaluate(()=>{ const V=window.__vt.st(), P=V.horP['KM 8']; return {P, ok:window.__seg.horOk('KM 8'), av:V.bit.some(e=>e.k==='hor'&&/habilitada/.test(e.txt))}; });
 ok(r.P&&r.P.by==='Dueño'&&new Date(r.P.until).getHours()===7&&r.ok&&r.av,'🌙 habilitada hasta que abra (07:00), con aviso');
 await p.evaluate(()=>{ const d=new Date(); d.setHours(10,0,0,0); window.__segNow=d.getTime(); window.__vt.st().horP={}; }); ok(await p.evaluate(()=>window.__seg.horOk('KM 8')),'10:00 dentro del horario: sin pedir nada'); await clr(p);
 await p.evaluate(()=>{ delete window.__segNow; document.querySelectorAll('#ventas button[data-vt="ini"]').forEach(x=>{ if(!x.textContent) x.remove(); }); });
 // huella
 await p.evaluate(()=>{ window.__segBioTest='Papá'; document.querySelector('[data-segop]').click(); }); await p.waitForTimeout(300); await p.click('#segOv [data-sgt="bio"]'); await p.click('#segOv [data-sg="badd"]'); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>JSON.parse(localStorage.getItem('seg-bio')||'[]').some(x=>x.by==='Dueño')),'👆 huella registrada en este aparato');
 await clr(p);
 r=await p.evaluate(()=>new Promise(res=>{ window.__plkAsk('probar',(by)=>res({by})); setTimeout(()=>{ const bb=document.querySelector('[data-pk="bio"]'); if(!bb) res({nobtn:1}); else bb.click(); },300); }));
 ok(r.by==='Papá','la clave del encargado ofrece «👆 Con huella o rostro» y la acepta'); await clr(p);
 // doble control
 await p.evaluate(()=>{ const V=window.__vt.st(); V.arts.vz={id:'vz',va:1,n:'Zinc perdido',u:1,bar:['7840199086493'],pvp:5000,cod:'3',neg:'pvp',prov:'Ditri',lab:'Y'}; V.stk.vz=0; V.inv={id:'ivd',t0:Date.now(),by:'Dueño',suc:'KM 8',tipo:'gen',desc:'Inventario general',ver:'oculto',fase:'comp',comp:1,it:{vz:{q:0,th:5,F:0,by:'Ana',t:Date.now(),h:[],vs:[]}}}; window.__vtAut=(w,d,cb)=>cb('Ana'); window.__inv.open(); }); await p.waitForTimeout(500);
 await p.click('#invOv [data-ivok="vz"]'); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>/Doble control/.test(document.body.innerText)&&!window.__vt.st().inv.it.vz.ok),'👥 quien contó no puede confirmar su propia diferencia');
 await p.evaluate(()=>{ document.querySelectorAll('.ss-ov,.vt-ov').forEach(o=>{ if(o.id!=='invOv') o.remove(); }); window.__vtAut=(w,d,cb)=>cb('Beto'); }); await p.click('#invOv [data-ivok="vz"]'); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>{ const o=window.__vt.st().inv.it.vz; return o.ok&&o.ok2&&o.ok2.by==='Beto'; }),'👥 otra persona la confirma');
 await p.evaluate(()=>{ window.__vt.st().inv=null; }); await clr(p);
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'sin desborde horizontal');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t869':'✅ t869'); })();
