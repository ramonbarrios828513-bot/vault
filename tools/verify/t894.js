// v1764 · 🎁 bonificaciones del pedido: desde X cajas, compro+regalo, motivo, a todos o elegidos, afecta o no el costo
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 const r=await p.evaluate(()=>{ const N={id:'t',prov:'X',lines:[{id:'a',n:'PAÑAL G',q:'50',pvp:'120000'},{id:'b',n:'PAÑAL M',q:'30',pvp:'60000'}],v:{a:{cf:'100000'},b:{cf:'50000'}},cond:[],tools:{},contado:false,
   bons:[{d:'50',cnt:'prod',a:'1',b:'1',mot:'Se llegó al pedido del vendedor',ap:'todos',sel:{},cost:0},{d:'20',cnt:'prod',a:'10',b:'1',mot:'Acción comercial',ap:'sel',sel:{b:1},cost:1}]}; return window.__ngBoT(N); });
 ok(r.L.a && r.L.a.l===50 && r.L.a.c===0 && Math.round(r.L.a.real)===100000, 'desde 50 (1+1) sin afectar costo: PAÑAL G 50+50, costo 100.000');
 ok(r.L.b && r.L.b.l===3 && Math.round(r.L.b.real)===Math.round(50000*30/33), 'PAÑAL M 10+1 que afecta costo: 30+3, costo real '+(r.L.b&&Math.round(r.L.b.real)));
 ok(/Se cumple: llegan 50/.test(r.html) && /Se llegó al pedido del vendedor/.test(r.html) && /entra al stock/.test(r.html), 'bloque con motivo y estado');
 ok(!errs.length, 'sin errores '+errs.join(' | ')); await b.close(); process.exit(fail?1:0); })();
