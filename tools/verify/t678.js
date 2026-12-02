// v1426 · 🧾 factura de compra con presentación y vencimiento (suma stock por vencimiento) + ajuste de stock por vencimiento y presentación
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 const d=(n)=>{ const x=new Date(); x.setDate(x.getDate()+n); return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'); }, V1=d(60), V2=d(500);
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=true; V.pr=V.pr||{}; V.pr.barFree=true; Object.keys(V.arts).forEach(k=>delete V.arts[k]); V.arts.vk={id:'vk',va:1,n:'Kitadol Forte',u:20,frac:true,bar:['7840199086491'],pvp:20000,costo:7000,cod:'1',neg:'pvp'}; V.arts.vu={id:'vu',va:1,n:'Alcohol 70',u:1,bar:['7840199086492'],pvp:5000,cod:'2',neg:'pvp'}; V.stk={vk:0,vu:0}; V.sold={}; V.lotes={}; V.smv=[]; V.facC=[]; V.inv=null; V.tabs.forEach(t=>t.lines=[]); window.__vt.open(); });
 await p.waitForTimeout(1200);
 ok(await p.isVisible('#ventas [data-vt="fcomp"]'),'botón 🧾 Factura de compra en ventas');
 await p.click('#ventas [data-vt="fcomp"]'); await p.waitForTimeout(300);
 await p.fill('#fcOv [data-fh="prov"]','Lasca'); await p.fill('#fcOv [data-fh="num"]','001-001-0000123');
 await p.fill('#fcQ','7840199086491'); await p.press('#fcQ','Enter'); await p.waitForTimeout(300);
 const setRow=async(i,o)=>{ await p.evaluate(([i,o])=>{ const tr=document.querySelector('#fcOv [data-fcr="'+i+'"]'); let el; for(const [k,v] of Object.entries(o)){ el=tr.querySelector('[data-fk="'+k+'"]'); el.value=v; } el.dispatchEvent(new Event('change',{bubbles:true})); },[i,o]); await p.waitForTimeout(200); };
 await setRow(0,{q:'2',ven:V1,lote:'A1',cu:'7000'});
 await p.click('#fcOv [data-fcdup="0"]'); await p.waitForTimeout(200); await setRow(1,{q:'1',ven:V2});
 await p.fill('#fcQ','7840199086492'); await p.press('#fcQ','Enter'); await p.waitForTimeout(300);
 await p.click('#fcOv [data-fcok]'); await p.waitForTimeout(300);
 console.log('MSG',await p.innerText('#fcOv [data-fcmsg]'), await p.evaluate(()=>[...document.querySelectorAll('#fcOv [data-fcr]')].map(t=>[...t.querySelectorAll('input,select')].map(i=>i.value).join('/')).join(' | '))); ok(/Renglón 3 .*falta la cantidad/.test(await p.innerText('#fcOv [data-fcmsg]')),'no guarda si falta la cantidad o el vencimiento de un renglón');
 await setRow(2,{q:'5',ven:V2});
 await p.click('#fcOv [data-fcok]'); await p.waitForTimeout(500);
 const s=await p.evaluate(()=>{ const V=window.__vt.st(), su=id=>V.stk[id]-(V.sold[id]||0); return {vk:su('vk'),vu:su('vu'),lk:(V.lotes.vk||[]).map(q=>q.vence+':'+q.lote+':'+q.q).join(),fc:V.facC.length,mv:V.smv.filter(m=>m.k==='compra').length,ref:(V.smv[0]||{}).ref}; });
 ok(s.vk===60&&s.vu===5&&s.lk===`${V1}:A1:40,${V2}:S/L:20`&&s.fc===1&&s.mv===3&&/001-001-0000123/.test(s.ref),'la factura suma al stock por vencimiento (2 cajas lote A1 + 1 caja otro vencimiento) y deja el movimiento 🛒 Compra: '+JSON.stringify(s));
 await p.fill('#fcOv [data-fh="prov"]','Lasca'); await p.fill('#fcOv [data-fh="num"]','001-001-0000123'); await p.fill('#fcQ','7840199086492'); await p.press('#fcQ','Enter'); await p.waitForTimeout(300); await setRow(0,{q:'1',ven:V2}); await p.click('#fcOv [data-fcok]'); await p.waitForTimeout(300);
 ok(/ya fue cargada/.test(await p.innerText('#fcOv [data-fcmsg]')),'no deja cargar dos veces la misma factura del mismo proveedor');
 await p.click('#fcOv [data-x]'); await p.waitForTimeout(200);
 // ajuste: salida de 1 caja del vencimiento largo
 await p.evaluate(()=>window.__smv.list('vk')); await p.waitForTimeout(300); await p.click('.smv [data-mvn="out"]'); await p.waitForTimeout(300);
 const opts=await p.$$eval('.vt-ov:last-child [data-mf="ven"] option',o=>o.map(x=>x.textContent)); ok(opts.length===2&&/vence primero/.test(opts[0]),'la salida pide de qué vencimiento sale: '+opts.join(' | '));
 await p.evaluate((V2)=>{ const o=[...document.querySelectorAll('.vt-ov')].pop(); o.querySelector('[data-mf="k"]').value='dano'; o.querySelector('[data-mf="q"]').value='1'; o.querySelector('[data-mf="ven"]').value='caja|'+V2; o.querySelector('[data-mf="obs"]').value='se rompió'; o.querySelector('[data-mf="ok"]').click(); },V2); await p.waitForTimeout(400);
 let l2=await p.evaluate(()=>window.__vt.st().lotes.vk.map(q=>q.vence+':'+q.q).join()); ok(l2===`${V1}:40`,'ajuste de salida (1 caja dañada) descuenta del vencimiento elegido: '+l2);
 // ajuste: entrada sobrante con vencimiento
 await p.evaluate(()=>{ document.querySelectorAll('.vt-ov').forEach(o=>o.remove()); window.__smv.list('vk'); }); await p.waitForTimeout(300); await p.click('.smv [data-mvn="in"]'); await p.waitForTimeout(300);
 await p.evaluate(()=>{ const o=[...document.querySelectorAll('.vt-ov')].pop(); o.querySelector('[data-mf="k"]').value='ajE'; o.querySelector('[data-mf="q"]').value='3'; o.querySelector('[data-mf="u"]').selectedIndex=o.querySelector('[data-mf="u"]').options.length-1; o.querySelector('[data-mf="obs"]').value='sobrante'; o.querySelector('[data-mf="ok"]').click(); }); await p.waitForTimeout(300);
 ok(/Falta la fecha de vencimiento/.test(await p.evaluate(()=>[...document.querySelectorAll('.vt-ov')].pop().innerText)),'la entrada sin vencimiento no se guarda');
 await p.evaluate((V2)=>{ const o=[...document.querySelectorAll('.vt-ov')].pop(); o.querySelector('[data-mf="ven"]').value=V2; o.querySelector('[data-mf="lote"]').value='B9'; o.querySelector('[data-mf="ok"]').click(); },V2); await p.waitForTimeout(400);
 const s3=await p.evaluate(()=>{ const V=window.__vt.st(); return {l:V.lotes.vk.map(q=>q.vence+':'+q.lote+':'+q.q).join(), st:V.stk.vk-(V.sold.vk||0)}; });
 ok(s3.l.endsWith(':B9:60')&&s3.st===100,'ajuste de entrada (3 cajas, sobrante) entra con su vencimiento y lote: '+JSON.stringify(s3));
 ok(!errs.length,'sin errores '+errs.slice(0,3).join(' | '));
 await b.close(); process.exit(fail?1:0); })();
