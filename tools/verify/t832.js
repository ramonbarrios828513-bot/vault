// v1683: VENTA COMPLETA de punta a punta, en celular y notebook: cargar por LECTOR (barra + Enter) y por DESCRIPCIÓN + «📋 Copiar barra», y cobrar con cada forma de pago (efectivo, débito, crédito, QR, transferencia, PIX). La barra desconocida avisa «No hay productos… Crear la ficha».
const setup=require('./rvlib.js');
const BAR='7841141001715';
(async()=>{ for (const vp of [{width:390,height:844},{width:1366,height:900}]) { const {b,p}=await setup({vp}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',vp.width,m);} };
 const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
 await p.evaluate((BAR)=>{ window.__ctaTest=1; window.__ctaRecv.all=()=>[{lab:'Continental vista',n:'1234567',ent:'Banco Continental',tit:'TITULAR X'}]; window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.pr=V.pr||{}; V.pr.barFree=true; V.stock={GS:{1000:50,5000:40,10000:40,50000:10,100000:10},BRL:{},USD:{}}; const id='pz1'; V.arts[id]={id,n:'PARACETAMOL PRUEBA 500 MG',pvp:12000,costo:6000,u:1,grp:'General',bar:[BAR]}; V.pres[id]=[{id:'caja',t:'caja',n:'Caja',bar:BAR,pvp:12000,q:1}]; V.stk[id]=100; V.sold[id]=0; V.tabs.forEach(t=>{t.lines=[]; delete t.cid;}); const t=V.tabs.find(x=>x.k==='v'); V.cur=t.id; window.__vt.open(); },BAR);
 await p.waitForTimeout(900); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove()));
 const lines=()=>p.evaluate(()=>{ const V=window.__vt.st(); return V.tabs.find(x=>x.id===V.cur).lines.reduce((s,l)=>s+l.q,0); });
 const clean=()=>p.evaluate(()=>document.querySelectorAll('.ask-ov').forEach(o=>o.remove()));
 // barra desconocida → aviso claro
 await p.fill('#vtQ','7790000000001'); await p.press('#vtQ','Enter'); await p.waitForTimeout(500);
 chk(/No hay productos con/.test(await p.evaluate(()=>(document.getElementById('vtRes')||{}).innerText||'')),'barra desconocida avisa «No hay productos… Crear la ficha»'); await p.fill('#vtQ','');
 const FPS=['ef','td','tc','qr','tr','tb'];
 for (let k=0;k<FPS.length;k++){ const fp=FPS[k], modo=k%2?'descripcion':'lector';
  if (modo==='lector'){ await p.fill('#vtQ',BAR); await p.press('#vtQ','Enter'); await p.waitForTimeout(600); }
  else { for (let t=0;t<3;t++){ await p.fill('#vtQ',''); await p.type('#vtQ','paracetamol prueba',{delay:15}); await p.waitForTimeout(500); if (await p.$('#vtRes:not([hidden]) [data-vt="pick"]')) break; } await p.evaluate(()=>{ const x=document.querySelector('#vtRes [data-vt="pick"]'); x&&x.click(); }); await p.waitForTimeout(500);
    const cp=await p.$('.ico-ov [data-nbcp]'); if(cp){ await p.evaluate(()=>document.querySelector('.ico-ov [data-nbcp]').click()); await p.waitForTimeout(600); } }
  await clean(); chk(await lines()===1, fp+' ('+modo+'): producto cargado en la grilla');
  await p.evaluate((fp)=>{ const s=document.querySelector('#ventas [data-vf="fp"]'); s.value=fp; s.dispatchEvent(new Event('change',{bubbles:true})); },fp); await p.waitForTimeout(500);
  const n0=await p.evaluate(()=>window.__vt.st().sales.length);
  await p.evaluate(()=>{ const b=document.querySelector('#ventas [data-vt="cobrar"]'); b&&b.click(); }); await p.waitForTimeout(700); await clean();
  await p.evaluate(()=>{ const r=document.querySelector('[data-vp="resto"][data-i="0"]'); r&&r.click(); }); await p.waitForTimeout(300);
  if (await p.$('[data-pcta="0"]')) { await p.fill('[data-pcta="0"]','1234567'); await p.dispatchEvent('[data-pcta="0"]','change'); await p.waitForTimeout(300); }
  if (fp==='ef') { for (const dd of ['10000','1000','100','100','100','100']) { await p.evaluate((dd)=>{ const r=document.querySelector('.vt-ov [data-vp="rq"][data-d="'+dd+'"]'); r&&r.click(); },dd); await p.waitForTimeout(300); } }
  for (let r=0;r<4;r++){ const okb=await p.$('[data-vp="ok"]'); if(!okb) break; await p.evaluate(()=>{ const o=document.querySelector('[data-vp="ok"]'); o&&o.click(); }); await p.waitForTimeout(700); for(let y=0;y<3;y++){ const yy=await p.$('.ask-ov [data-ak=yes]'); if(yy){ await yy.click(); await p.waitForTimeout(400);} } if (await p.evaluate((n0)=>window.__vt.st().sales.length>n0,n0)) break; }
  const sv=await p.evaluate(()=>{ const S=window.__vt.st().sales; return S[S.length-1]; });
  const done=await p.evaluate((n0)=>window.__vt.st().sales.length===n0+1,n0);
  if(!done){ const why=await p.evaluate(()=>[...document.querySelectorAll('.ico-ov,.vt-ov,.toast,#toast')].map(o=>o.innerText.slice(0,300)).join(' || ')); console.log('   ↳ '+fp+' no cobró. Pantalla: '+why.replace(/\s+/g,' ').slice(0,600)); }
  chk(done, fp+' ('+modo+'): venta cobrada'); if(done) chk(sv.pays && sv.pays.some(x=>x.fp===fp), fp+': forma de pago en la venta '+JSON.stringify(sv.pays&&sv.pays.map(x=>x.fp)));
  await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov,.tk-ov').forEach(o=>o.remove())); await p.waitForTimeout(300);
  await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.k==='v' && !x.lines.length) || V.tabs.find(x=>x.k==='v'); V.cur=t.id; t.lines=[]; window.__vt.open(); }); await p.waitForTimeout(500); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove()));
 }
 const stk=await p.evaluate(()=>{ const V=window.__vt.st(); return (V.sold||{}).pz1; }); chk(stk>=6,'el stock vendido sumó las 6 ventas: '+stk);
 chk(!errs.length,'errores '+errs.join('|'));
 console.log(ok?'✅ t832 '+vp.width:'❌ t832 '+vp.width); await b.close(); } })();
