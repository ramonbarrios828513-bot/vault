// v1763 · 🧾 notas de crédito del pedido: ₲ por caja o total, motivo, a todos o elegidos, afecta o no el costo
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 const r=await p.evaluate(()=>{ const N={id:'t',prov:'X',lines:[{id:'a',n:'PAÑAL G',q:'100',pvp:'120000'},{id:'b',n:'PAÑAL M',q:'50',pvp:'60000'}],v:{a:{cf:'100000'},b:{cf:'50000'}},cond:[],tools:{},contado:false,
   ncs:[{t:'caja',m:'1000',mot:'Acción contra el contrabando',ap:'sel',sel:{a:1},cost:1},{t:'global',m:'300000',mot:'Por temporada',ap:'todos',sel:{},cost:0}]}; return window.__ngNcT(N); });
 ok(Math.round(r.fac)===12500000, 'factura 12.500.000 ('+r.fac+')');
 ok(Math.round(r.tot)===400000 && Math.round(r.pagar)===12100000, 'NC 100×1.000 + 300.000 = 400.000 · a pagar 12.100.000 ('+r.tot+' / '+r.pagar+')');
 ok(Math.round(r.L.a.real)===99000 && Math.round(r.L.b.real)===50000, 'costo real: PAÑAL G 99.000 (afecta), PAÑAL M 50.000 (la global no afecta) ('+r.L.a.real+' / '+r.L.b.real+')');
 ok(/contrabando/.test(r.html) && /a pagar Gs 12\.100\.000/.test(r.html) && /COSTO REAL/.test(r.html) && /solo a los que elijo/.test(r.html), 'bloque con motivo, a pagar y tabla de costo real');
 ok(!errs.length, 'sin errores '+errs.join(' | ')); await b.close(); process.exit(fail?1:0); })();
