// v1725 · 📉 Monitor de pérdidas: adelantos, descuentos, intereses (también el del hermano), comisiones; por mes/año, % de ventas, por qué pasó y cómo evitarlo
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p,errs}=await setup({vp});
 await p.evaluate(()=>{ const T=window.__tes.st(), f=(x)=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'), H=f(new Date()), add=(n)=>{const d=new Date(); d.setDate(d.getDate()+n); return f(d);}; const M0=H.slice(0,7)+'-02';
  T.cfg.ventaDia=20000000;
  T.chq.push({id:'a1',prov:'PRESTAMO RAMON/DLK',cta:'Basa-G',num:'15603580',monto:30000000,co:add(5),st:'pend',adv:{rec:28650000,ent:'continental',f:M0}});
  T.chq.push({id:'w1',prov:'QUIMFA',cta:'Basa-G',num:'9',monto:10000000,co:add(-30)>M0?add(-30):M0,st:'pag'});
  T.deu.push({id:'dh',acr:'Hermano',est:'Activo',es:'Sin cuota (solo interés)',mes:4000000,int:4000000,fini:H.slice(0,7)+'-01',dia:10,total:200000000});
  T.cfg.dsco=(T.cfg.dsco||[]).concat([{id:'ds1',f:M0,ent:'Financiera X',lib:'Cliente',nro:'5',m:10000000,c:400000,neto:9600000}]);
  T.mov=(T.mov||[]).concat([{id:'mv1',f:M0,cta:'Basa-G',mot:'Comisión bancaria',sal:150000}]);
  window.__tes.ui.tab='perd'; window.__tes.open(); });
 await p.waitForTimeout(1300);
 const t=await p.evaluate(()=>{ const a=document.getElementById('tesoreria'); return a?a.innerText.replace(/\s+/g,' '):''; });
 ok(/MONITOR DE PÉRDIDAS FINANCIERAS/i.test(t),'se abre el monitor');
 ok(/Este mes 5\.900\.000/i.test(t),'este mes: 1.350.000 adelanto + 400.000 descuento + 4.000.000 interés + 150.000 comisión = 5.900.000');
 ok(/Intereses de préstamos 4\.000\.000/i.test(t),'el interés del hermano cuenta como pérdida');
 ok(/% de las ventas/i.test(t)&&/Por qué pasó/i.test(t)&&/Cómo evitarlo/i.test(t)&&/Reserva/i.test(t),'muestra % de ventas, por qué pasó y cómo evitarlo');
 ok(/Qué plata te sale más cara/i.test(t)&&/Hermano 2 % por mes/i.test(t),'ranking: el del hermano 2 % por mes');
 await p.click('#tesoreria [data-perdadd]'); await p.waitForTimeout(400);
 await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov')].pop(); const m=o.querySelector('[data-k="m"]'); m.value='5000000'; m.dispatchEvent(new Event('input',{bubbles:true})); const b=o.querySelector('[data-tx="ok"]')||[...o.querySelectorAll('button')].find(x=>/Guardar/.test(x.textContent)); b.click(); }); await p.waitForTimeout(500);
 for(let k=0;k<2;k++){ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(300); }
 await p.waitForTimeout(500); const t2=await p.evaluate(()=>document.getElementById('tesoreria').innerText.replace(/\s+/g,' '));
 ok(/Este mes 6\.600\.000/i.test(t2),'adelanto de tarjeta 5.000.000 al 14 % = 700.000 más → este mes 6.600.000');
 ok(/Adelanto de tarjeta 14 % por mes/i.test(t2),'el adelanto de tarjeta aparece en el ranking');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),'sin desborde horizontal');
 ok(!errs.length,'sin errores '+errs.join('|')); await b.close(); }
 console.log(bad?'❌ t865':'✅ t865'); })();
