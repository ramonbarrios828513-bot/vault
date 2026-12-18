// v1759 · 🎉 promos: lleva N paga M, hasta el tope, cantidad desde/hasta, kit, motivo · 💡 sugerencias y 🎂 hoy
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const W of [1366,360]) { const {b,p,errs}=await setup({vp:{width:W,height:W>500?900:740}});
 const r=await p.evaluate(()=>{ document.querySelectorAll('.vt-ov').forEach(o=>o.remove()); window.__vt.open(); const V=window.__vt.st(); const o={};
  V.arts.pa={id:'pa',n:'CREMA A',grp:'Prueba890',pvp:100000,costo:20000,cod:'89001'}; V.arts.pb={id:'pb',n:'CREMA B',grp:'Prueba890',pvp:100000,costo:40000,cod:'89002'};
  V.drl=V.drl||{g:{},r:{},p:{}}; V.drl.g=V.drl.g||{}; V.drl.g['Prueba890']={refP:40};
  const base={on:true,v2:1,dias:[],meses:[],cli:'todos',todos:true,fp:'*',bk:''};
  const LA=q=>({aid:'pa',n:'CREMA A',q:q,pvp:100000,cost:20000}), LB=q=>({aid:'pb',n:'CREMA B',q:q,pvp:100000,cost:40000});
  const e=(L,t)=>window.__engT(t||{cat:'cd',lines:[L]},L,'ef','');
  o.sin=e(LA(1)).p;
  V.pr.promos=[Object.assign({id:'x1',nom:'3x2',tipo:'nxm',nN:3,nM:2,ap:'lis',apv:'89001'},base)]; o.n3=e(LA(3)).p; o.n2=e(LA(2)).p; o.n6=e(LA(7)).p; o.w3=e(LA(3)).why;
  V.pr.promos=[Object.assign({id:'x2',nom:'Mayorista',tipo:'tope',ap:'lis',apv:'89002',qmin:10},base)]; o.t5=e(LB(5)).p; o.t10=e(LB(10)).p;
  V.pr.promos=[Object.assign({id:'x3',nom:'Kit',tipo:'pct',pct:30,ap:'kit',apv:'89001, 89002'},base)]; const ka=LA(1), kb=LB(1); o.k1=e(ka,{cat:'cd',lines:[ka]}).p; o.k2=e(ka,{cat:'cd',lines:[ka,kb]}).p; o.k3=e(kb,{cat:'cd',lines:[ka,kb]}).p;
  V.pr.promos=[]; return o; });
 ok(Math.abs(r.sin-20)<1e-6, W+' sin promo: tope 50 · 40% del tope = 20% ('+r.sin+')');
 ok(Math.abs(r.n3-100/3)<1e-3 && Math.abs(r.n2-20)<1e-6, W+' 3×2: lleva 3 = 33,3% · lleva 2 = sin la promo (20%) '+r.n3+' '+r.n2+' '+r.w3);
 ok(Math.abs(r.n6-200/7)<1e-3 && /lleva 3, paga 2/.test(r.w3), W+' 3×2 con 7 unidades: 2 gratis = 28,6% · el porqué lo dice');
 ok(Math.abs(r.t5-18)<1e-6 && Math.abs(r.t10-45)<1e-6, W+' hasta el tope desde 10 unidades: 5 u = 18% (40% de 45) · 10 u = 45% (el tope) ('+r.t5+' / '+r.t10+')');
 ok(Math.abs(r.k1-20)<1e-6 && Math.abs(r.k2-30)<1e-6 && Math.abs(r.k3-30)<1e-6, W+' kit: solo A = 20% · A + B juntos = 30% en los dos');
 await p.evaluate(()=>window.__drl.open('pr')); await p.waitForTimeout(400); await p.click('[data-prnew]'); await p.waitForTimeout(300);
 const sl=p.locator('[data-prq="0|tipo"]'); await sl.selectOption('nxm'); await p.waitForTimeout(300); ok(await p.locator('[data-prq="0|nN"]').count()===1 && /Cantidad:/.test(await p.textContent('#drlMod')) && /Motivo:/.test(await p.textContent('#drlMod')), W+' editor: «lleva N paga M», cantidad y motivo');
 const nn=p.locator('[data-prq="0|nN"]'); await nn.fill('3'); await nn.dispatchEvent('change'); await p.waitForTimeout(300); const q0=await p.evaluate(()=>window.__vt.st().pr.promos[0]); ok(q0.tipo==='nxm' && q0.nN===3, W+' guarda lleva 3');
 await p.evaluate(()=>{ const V=window.__vt.st(); const d=new Date(); V.clients=V.clients||[]; V.clients.push({id:'cumx',n:'Marta Cumple',tel:'0981 123 456',cat:'cd',cum:'1990-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),demo:1}); });
 await p.click('[data-drt="sug"]'); await p.waitForTimeout(400); const ts=await p.textContent('#drlMod'); ok(/Sugerencias/.test(ts) && /Marta Cumple/.test(ts) && await p.locator('#drlMod a[href*="wa.me/595981123456"]').count()===1, W+' 🎂 Hoy: cumpleaños con WhatsApp');
 const nb=await p.locator('[data-sugmk]').count(); if (nb) { const n0=await p.evaluate(()=>window.__vt.st().pr.promos.length); await p.locator('[data-sugmk]').first().click(); await p.waitForTimeout(400); const P=await p.evaluate(()=>window.__vt.st().pr.promos); ok(P.length===n0+1 && P[0].on===false && !!P[0].mot, W+' sugerencia → promo creada APAGADA con motivo ('+P[0].nom+')'); } else ok(true, W+' (sin sugerencias hoy)');
 if (W===1366) await p.screenshot({path:'/tmp/t890.png'});
 ok(!errs.length, W+' sin errores '+errs.join(' | ')); await b.close(); }
 process.exit(fail?1:0); })();
