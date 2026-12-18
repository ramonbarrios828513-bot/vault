// v1761 · 🔒 ganancia bloqueada obligatoria, tramos de ganancia bloqueada según el proveedor, 🌎 productos fuera del esquema
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const W of [1366,360]) { const {b,p,errs}=await setup({vp:{width:W,height:W>500?900:740}});
 const r=await p.evaluate(()=>{ document.querySelectorAll('.vt-ov').forEach(o=>o.remove()); window.__vt.open(); const V=window.__vt.st(); const o={};
  V.arts.k1={id:'k1',n:'PRODUCTO 65',grp:'Prueba892',pvp:100000,costo:35000,cod:'89201'}; V.arts.k2={id:'k2',n:'PRODUCTO 80',grp:'Prueba892',pvp:100000,costo:20000,cod:'89202'}; V.arts.k3={id:'k3',n:'VITAMINA USA',grp:'Prueba892',pvp:100000,costo:100000,cod:'89203'};
  V.drl=V.drl||{g:{},r:{},p:{}}; V.drl.g=V.drl.g||{}; V.drl.p=V.drl.p||{}; V.drl.g['Prueba892']={ref:25}; V.pr.techo=60; V.pr.umb=15; V.pr.com=Object.assign({},V.pr.com,{tc:3});
  const L=(id,c)=>({aid:id,n:id,q:1,pvp:100000,cost:c}), e=(cat,fp,l)=>window.__engT({cat:cat,lines:[]},l,fp,'');
  V.pr.ret=''; const a0=e('cd','ef',L('k1',35000)); o.noRetP=a0.p; o.noRetWhy=a0.why; o.noRetMb=a0.mb;
  V.pr.ret=15; V.pr.retT=[]; o.d65=e('cd','ef',L('k1',35000)).dep; o.d80=e('cd','ef',L('k2',20000)).dep;
  V.pr.retT=[[80,25]]; o.d80t=e('cd','ef',L('k2',20000)).dep; o.d65t=e('cd','ef',L('k1',35000)).dep;
  V.drl.p.k3={fuE:110000,fuT:120000,fuX:115000,fuM:'traído de Estados Unidos'}; const t={cat:'cd',lines:[]}; const f1=window.__lineT(t,L('k3',100000),'ef',''), f2=window.__lineT(t,L('k3',100000),'tc','');
  o.fuE=f1.u; o.fuT=f2.u; o.fuWhy=f1.why; o.fuQ=window.__lineT(t,L('k3',100000),'qr','').u; o.fuX=window.__lineT(t,L('k3',100000),'tb','').u;
  return o; });
 ok(r.noRetP===0 && /Falta cargar la ganancia bloqueada/.test(r.noRetWhy) && !r.noRetMb, W+' sin ganancia bloqueada: nadie tiene descuento y se vende con cualquier pago ('+r.noRetP+')');
 ok(Math.abs(r.d65-50)<1e-6 && Math.abs(r.d80-60)<1e-6, W+' retención 15, tope máx. 60: proveedor 65 → 50, 80 → 60 ('+r.d65+', '+r.d80+')');
 ok(Math.abs(r.d80t-55)<1e-6 && Math.abs(r.d65t-50)<1e-6, W+' tramo «desde 80 retengo 25»: 80 → 55, 65 sigue en 50 ('+r.d80t+', '+r.d65t+')');
 ok(r.fuE===110000 && r.fuT===120000 && r.fuQ===120000 && r.fuX===115000 && /Precio manual/.test(r.fuWhy), W+' precio manual: efectivo 110.000 · tarjeta 120.000 · QR = tarjeta · PIX 115.000 ('+[r.fuE,r.fuT,r.fuQ,r.fuX].join(' / ')+')');
 await p.evaluate(()=>window.__drl.open('p')); await p.waitForTimeout(500); const t=await p.textContent('#drlMod'); ok(/Precio manual/.test(t), W+' columna y filtro 💲 Precio manual en Productos');
 if (W===1366) await p.screenshot({path:'/tmp/t892.png'});
 ok(!errs.length, W+' sin errores '+errs.join(' | ')); await b.close(); }
 process.exit(fail?1:0); })();
