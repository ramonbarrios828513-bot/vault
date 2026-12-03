// v1425 · 📅 venta por vencimiento: 1 vencimiento → no pregunta; 2+ → elegir; si no es el más próximo avisa; cascada al volver a leer la barra; al cobrar sale del vencimiento elegido
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 const d=(n)=>{ const x=new Date(); x.setDate(x.getDate()+n); return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); }, V1=d(14), V2=d(400);
 await p.evaluate(([V1,V2])=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.obj=Object.assign(V.obj||{}, {suc:'KM 7 Central'}); Object.keys(V.arts).forEach(k=>delete V.arts[k]); V.arts.vk={id:'vk',va:1,n:'Kitadol Forte caja x20',u:20,bar:['7840199086491'],pvp:20000,costo:7000,cod:'1',frac:false,neg:'pvp',prov:'Lasca'}; V.arts.vu={id:'vu',va:1,n:'Uno solo',u:1,bar:['7840199086492'],pvp:5000,costo:2000,cod:'2',neg:'pvp'}; V.stk.vk=60; V.sold.vk=0; V.stk.vu=10; V.sold.vu=0; V.lotes={vk:[{id:'a',lote:'A',vence:V1,q:20},{id:'b',lote:'B',vence:V2,q:40}]}; V.sales=[]; V.hist=[]; V.sucS={}; V.tabs.forEach(t=>t.lines=[]); V.cur=V.tabs[0].id; V.tabs[0].k='v'; V.stock={GS:{50000:5,20000:5,10000:5,5000:5,2000:5,1000:5},BRL:{},USD:{}}; window.__vt.open(); },[V1,V2]);
 await p.waitForTimeout(1300);
 const scan=async(bar)=>{ await p.click('#vtQ'); await p.fill('#vtQ',bar); await p.keyboard.press('Enter'); await p.waitForTimeout(500); };
 const lines=()=>p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.id===V.cur); return t.lines.map(L=>(L.ven||'-')+':'+L.q+(L.venSalto?':salto':'')).join(); });
 await scan('7840199086492');
 ok(!(await p.$('[data-venpick]'))&&/-:1|:1/.test(await lines()),'producto con un solo vencimiento: no pregunta nada');
 await scan('7840199086491');
 const pk=await p.$('[data-venpick]'); const tx=pk?await pk.innerText():'';
 ok(!!pk&&/2 vencimientos/.test(tx)&&/vence primero/.test(tx),'con 2 vencimientos pide elegir y marca ⭐ el que vence primero');
 // elige el lejano → avisa
 let asked=''; await p.evaluate(()=>{ window.__askOld=window.__askBox; window.__askBox=function(m,i,d,cb){ window.__askMsg=m; cb(true); }; });
 await p.evaluate((v)=>document.querySelector('[data-venpick] [data-venv="'+v+'"]').click(),V2); await p.waitForTimeout(400);
 asked=await p.evaluate(()=>{ const o=document.querySelector('.ask-ov'); return o?o.innerText:''; }); await p.click('.ask-ov [data-ak=yes], [data-cf=yes]'); await p.waitForTimeout(400);
 ok(/MÁS CERCANO/.test(asked)&&new RegExp(V2+':1:salto').test(await lines()),'elegir el que no es el más próximo avisa «hay un vencimiento más cercano» y queda marcado');
 // el más próximo: 1 caja; la segunda no alcanza → cascada
 await scan('7840199086491'); await p.evaluate((v)=>document.querySelector('[data-venpick] [data-venv="'+v+'"]').click(),V1); await p.waitForTimeout(400);
 await scan('7840199086491');
 const l3=await lines(); const pk3=await p.$('[data-venpick]');
 ok(!pk3&&new RegExp(V2+':2').test(l3)&&new RegExp(V1+':1').test(l3),'el vencimiento corto se agotó: al volver a leer la barra carga sola del siguiente (cascada): '+l3);
 ok(/vence \d\d\/\d\d\/\d{4}/.test(await p.evaluate(()=>document.getElementById('ventas').innerText)),'el renglón muestra «📅 vence dd/mm/aaaa»');
 // cobrar → los lotes salen del vencimiento elegido
 await p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(x=>x.id===V.cur); t.lines=t.lines.filter(L=>L.aid==='vk'); t.cat='sd'; t.fp='ef'; window.__vt.open(); }); await p.waitForTimeout(1200);
 await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(400); await p.evaluate(()=>{ const i=document.querySelector('.vt-ov [data-rqn="50000"]'); i.value='2'; i.dispatchEvent(new Event('input',{bubbles:true})); }); await p.waitForTimeout(300);
 await p.click('.vt-ov [data-vp="ok"]'); await p.waitForTimeout(400); await p.evaluate(()=>{ const v=document.querySelector('[data-vok]'); if(v) v.click(); }); await p.waitForTimeout(500);
 const rest=await p.evaluate(()=>window.__vt.st().lotes.vk.map(q=>q.lote+':'+q.q).join());
 ok(rest==='',`al cobrar sale de cada vencimiento lo cargado (queda vacío): «${rest}»`);
 ok(!errs.length,'sin errores '+errs.slice(0,3).join(' | '));
 await b.close(); process.exit(fail?1:0); })();
