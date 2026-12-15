// v1718 · 🛵 delivery: «Cobrar en la puerta» con la forma de pago REAL (recalcula, comprobante obligatorio) → pasa a venta → cobra → 📲 mandar por WhatsApp/correo · 🔁 Corregir venta: corrección de forma de pago (mismo total), anulación + factura nueva (cambia total), devolución con 🎟️ vale de compra
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ for (const vp of [{width:1300,height:900},{width:390,height:844}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ window.__noBarVal=1; window.__dlvTest=1; window.__ctaTest=1; window.__dvAutTest='Encargado'; window.__vtAut=(w,pre,d)=>d('Encargado'); window.__OPEN=[]; window.open=(u)=>{ window.__OPEN.push(u); return null; }; if(window.__ctaRecv) window.__ctaRecv.all=()=>[{lab:'Continental vista',n:'1234567',ent:'Banco Continental',tit:'TITULAR X'}];
  window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.vendAct='Ana'; V.stock={GS:{1000:50,5000:40,10000:40,50000:10,100000:10},BRL:{},USD:{}};
  const id='vadl1'; V.arts[id]={id,n:'Prod Delivery',pvp:100000,costo:35000,u:1,grp:'General'}; V.pres[id]=[{id:'caja'}]; V.stk[id]=50; V.sold[id]=0;
  const cl={id:'cdv1',n:'Cliente Delivery',tel:'0981123456',mail:'cli@correo.com',cat:'cd'}; V.clients=V.clients||[]; V.clients.push(cl);
  let t=V.tabs.find(x=>x.k==='p'); t.lines=[{aid:id,pid:'caja',pt:'caja',n:'Prod Delivery',pvp:100000,cost:35000,uq:1,q:2,val:true},{aid:'dlv',n:'🛵 Delivery GRATIS',pvp:0,cost:0,q:1,nodesc:true}]; t.dlv=true; t.dlvFree={mot:'prueba',by:'Encargado',t:Date.now()}; t.cid=cl.id; t.cli=cl.n; t.cat='cd'; t.fp='ef'; t.dfp='ef'; V.cur=t.id; window.__vt.open(); });
 await p.waitForTimeout(500); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 ok(await p.evaluate(()=>!!document.querySelector('#ventas [data-vt="puerta"]')),'botón «🛵 Cobrar en la puerta» en el pedido de delivery');
 await p.click('#ventas [data-vt="puerta"]'); await p.waitForTimeout(400);
 const r0=await p.evaluate(()=>{ const o=document.getElementById('dvPuerta'); return o?o.innerText:''; }); ok(/lo que dijo/.test(r0)&&/Efectivo/.test(r0),'muestra cada forma de pago con su total y lo que dijo el cliente');
 await p.evaluate(()=>{ const r=document.querySelector('#dvPuerta input[name="dvfp"][value="tr"]'); r.checked=true; r.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(300);
 ok(/Cambió la forma de pago/.test(await p.evaluate(()=>document.getElementById('dvPuerta').innerText)),'avisa «🔁 Cambió la forma de pago» con el total');
 await p.click('#dvPuerta [data-dv="ok"]'); await p.waitForTimeout(300); ok(/comprobante/.test(await p.evaluate(()=>document.querySelector('#dvPuerta [data-dvmsg]').textContent)),'sin N.º de comprobante no deja');
 await p.fill('#dvPuerta [data-dvk="comp"]','998877'); await p.click('#dvPuerta [data-dv="ok"]'); await p.waitForTimeout(1300);
 let st=await p.evaluate(()=>{ const V=window.__vt.st(), t=V.tabs.find(x=>x.id===V.cur); return {k:t.k, fp:t.fp, cob:t.cobP, pay:!!document.querySelector('[data-vp="ok"]')}; }); ok(st.k==='v'&&st.fp==='tr'&&st.cob&&st.cob.comp==='998877'&&st.pay,'pasó a venta con transferencia y abrió el cobro '+JSON.stringify({k:st.k,fp:st.fp,pay:st.pay}));
 const n0=await p.evaluate(()=>window.__vt.st().sales.length);
 await p.evaluate(()=>{ const r=document.querySelector('[data-vp="resto"][data-i="0"]'); r&&r.click(); }); await p.waitForTimeout(300);
 if (await p.$('[data-pcta="0"]')) { await p.fill('[data-pcta="0"]','1234567'); await p.dispatchEvent('[data-pcta="0"]','change'); await p.waitForTimeout(300); }
 for (let r=0;r<4;r++){ const okb=await p.$('[data-vp="ok"]'); if(!okb) break; await p.evaluate(()=>{ const o=document.querySelector('[data-vp="ok"]'); o&&o.click(); }); await p.waitForTimeout(700); for(let y=0;y<3;y++){ const yy=await p.$('.ask-ov [data-ak=yes]'); if(yy){ await yy.click(); await p.waitForTimeout(400);} } if (await p.evaluate((n0)=>window.__vt.st().sales.length>n0,n0)) break; }
 await p.waitForTimeout(700);
 const sv=await p.evaluate(()=>{ const S=window.__vt.st().sales; return S[S.length-1]; }); ok(sv&&sv.pays&&sv.pays[0].fp==='tr'&&sv.cobP&&sv.cobP.dijo==='ef'&&sv.dlv,'venta cobrada con transferencia y guarda «dijo efectivo» '+JSON.stringify(sv&&sv.pays));
 ok(await p.evaluate(()=>!!document.getElementById('dvSend')),'después del cobro se abre «📲 Mandar el comprobante»');
 await p.click('#dvSend [data-ds="wa"]'); await p.waitForTimeout(300); ok(await p.evaluate(()=>window.__OPEN.some(u=>/wa\.me\/595981123456\?text=/.test(u))),'WhatsApp al 595981123456 con el comprobante');
 await p.click('#dvSend [data-ds="em"]'); await p.waitForTimeout(300); ok(await p.evaluate(()=>window.__OPEN.some(u=>/^mailto:cli%40correo\.com/.test(u))),'correo al cliente');
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.tk-ov').forEach(o=>o.remove()));
 // 🔁 corregir: forma de pago con mismo total (transferencia → efectivo: los dos 0 %)
 await p.click('#ventas [data-vt="tkls"]').catch(async()=>{ await p.evaluate(()=>{ const b=document.querySelector('[data-vt="tkls"]'); b&&b.click(); }); }); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!!document.querySelector('#dvTkls [data-tkc="0"]')),'«🧾 Ver tickets» tiene 🔁 Corregir y 📲 Mandar');
 await p.click('#dvTkls [data-tkc="0"]'); await p.waitForTimeout(300);
 await p.evaluate(()=>{ const r=document.querySelector('#dvCorr input[name="dck"][value="fp"]'); r.checked=true; r.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(200);
 await p.evaluate(()=>{ const s=document.querySelector('#dvCorr [data-dck="fp"]'); s.value='ef'; s.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(200);
 ok(/CORRECCIÓN DE FORMA DE PAGO/.test(await p.evaluate(()=>document.getElementById('dvCorr').innerText)),'mismo total → «📝 corrección de forma de pago» (sin anular)');
 await p.click('#dvCorr [data-dc="ok"]'); await p.waitForTimeout(300); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(600);
 let s1=await p.evaluate((num)=>window.__vt.st().sales.find(x=>x.num===num),sv.num); ok(s1.corr&&s1.corr.length===1&&s1.pays[0].fp==='ef'&&!s1.anu,'quedó corregida a efectivo, sin anular');
 // 🔁 corregir: a crédito cambia el total → anula y refactura
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove())); await p.evaluate(()=>window.__dv.corr(window.__vt.st().sales[window.__vt.st().sales.length-1])); await p.waitForTimeout(300);
 await p.evaluate(()=>{ const r=document.querySelector('#dvCorr input[name="dck"][value="fp"]'); r.checked=true; r.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(200);
 await p.evaluate(()=>{ const s=document.querySelector('#dvCorr [data-dck="fp"]'); s.value='tc'; s.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(200);
 ok(/ANULA/.test(await p.evaluate(()=>document.getElementById('dvCorr').innerText)),'cambia el total → «🚫 se anula y factura nueva»');
 await p.click('#dvCorr [data-dc="ok"]'); await p.waitForTimeout(300); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(800);
 const s2=await p.evaluate((num)=>{ const S=window.__vt.st().sales; return {o:S.find(x=>x.num===num), n:S[S.length-1]}; },sv.num); ok(s2.o.anu&&s2.n.ref===sv.num&&s2.n.pays[0].fp==='tc'&&s2.n.total>s2.o.total,'anulada y factura nueva con crédito por más '+s2.o.total+' → '+s2.n.total);
 // ↩️ devolución con vale de compra
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove())); const sold0=await p.evaluate(()=>window.__vt.st().sold.vadl1);
 await p.evaluate(()=>window.__dv.corr(window.__vt.st().sales[window.__vt.st().sales.length-1])); await p.waitForTimeout(300);
 await p.evaluate(()=>{ const r=document.querySelector('#dvCorr input[name="dck"][value="dev"]'); r.checked=true; r.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(200);
 await p.evaluate(()=>{ const i=document.querySelector('#dvCorr [data-dcq="0"]'); i.value='1'; i.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(200);
 await p.click('#dvCorr [data-dc="ok"]'); await p.waitForTimeout(300); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(700);
 const s3=await p.evaluate(()=>{ const V=window.__vt.st(), c=V.clients.find(x=>x.id==='cdv1'); return {fav:c.favor, vales:(V.vales||[]).length, sold:V.sold.vadl1, devs:V.sales[V.sales.length-1].devs, corrs:(V.corrs||[]).length}; });
 ok(s3.vales===1&&s3.fav>0&&s3.sold===sold0-1&&s3.devs&&s3.devs.length===1,'devolución: 1 vuelve al stock y 🎟️ vale a favor del cliente '+JSON.stringify(s3));
 ok(s3.corrs===3,'quedan 3 correcciones en el registro');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t860':'✅ t860'); })();
