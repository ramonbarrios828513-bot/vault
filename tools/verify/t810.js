// v1651: cobro por transferencia → obligatorio «¿A qué cuenta cae?» (cuentas de Gestión de cheques, con titular); queda en la venta y en el ticket
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(()=>{ window.__noBarVal=1; window.__ctaTest=1; window.__ctaRecv.all=()=>[{lab:'Continental vista',n:'1234567',ent:'Banco Continental',tit:'TITULAR X'}]; window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.stock={GS:{1000:50,5000:20,10000:20},BRL:{},USD:{}}; V.vendAct='Ana'; const id='vtr1'; V.arts[id]={id,n:'ProdTR',pvp:9800,costo:5000,u:1,grp:'General'}; V.pres[id]=[{id:'caja'}]; V.stk[id]=50; V.sold[id]=0; const t=V.tabs.find(x=>x.k==='v'); t.lines=[{aid:id,pid:'caja',pt:'caja',n:'ProdTR',pvp:9800,cost:5000,uq:1,q:1,val:true}]; t.fp='tr'; t.t0=Date.now(); V.cur=t.id; window.__vt.open(); });
 await p.waitForTimeout(400); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut').forEach(o=>o.remove()));
 await p.evaluate(()=>{ const b=document.querySelector('#ventas [data-vt="cobrar"]'); b&&b.click(); }); await p.waitForTimeout(700);
 chk(!!(await p.$('[data-pcta="0"]')),'pide la cuenta');
 const n0=await p.evaluate(()=>window.__vt.st().sales.length);
 await p.evaluate(()=>{ const r=document.querySelector('[data-vp="resto"][data-i="0"]'); r&&r.click(); }); await p.waitForTimeout(300);
 await p.click('[data-vp="ok"]'); await p.waitForTimeout(600);
 chk(await p.evaluate(()=>window.__vt.st().sales.length)===n0,'sin cuenta no cobra');
 await p.fill('[data-pcta="0"]','999'); await p.dispatchEvent('[data-pcta="0"]','change'); await p.waitForTimeout(400); chk(/no está en Gestión de cheques/.test(await p.evaluate(()=>document.querySelector('.vt-cta').innerText)),'cuenta desconocida avisa'); await p.click('[data-vp="ok"]'); await p.waitForTimeout(500); chk(await p.evaluate(()=>window.__vt.st().sales.length)===n0,'cuenta desconocida no cobra'); await p.fill('[data-pcta="0"]','1234567'); await p.dispatchEvent('[data-pcta="0"]','change'); await p.waitForTimeout(400); chk(/Banco Continental/.test(await p.evaluate(()=>document.querySelector('.vt-cta').innerText))&&/TITULAR X/.test(await p.evaluate(()=>document.querySelector('.vt-cta').innerText)),'relaciona banco y titular'); await p.fill('[data-pr="0"]','TR-555'); await p.dispatchEvent('[data-pr="0"]','change'); await p.waitForTimeout(300);
 await p.click('[data-vp="ok"]'); await p.waitForTimeout(800); for(let k=0;k<3;k++){ const y=await p.$('.ask-ov [data-ak=yes]'); if(y){ await y.click(); await p.waitForTimeout(400);} }
 const sv=await p.evaluate(()=>{ const S=window.__vt.st().sales; return S[S.length-1]; });
 chk(sv&&sv.pays&&sv.pays[0].cta==='Continental vista'&&sv.pays[0].ctaN==='1234567'&&sv.pays[0].ctaT==='TITULAR X','queda en la venta '+JSON.stringify(sv&&sv.pays));
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
