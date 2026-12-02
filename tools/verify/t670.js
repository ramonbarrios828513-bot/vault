// v1419 · 🏭 Ficha de proveedor: datos, negociación, retorno global con meta y cobros, incentivos, compras por mes/año; traer negociación a la orden
const setup=require("./rvlib.js");
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768}});
 await p.evaluate(()=>{ window.__vt.open(); }); await p.waitForTimeout(300);
 await p.evaluate(async()=>{ const wb=await (await fetch('/mig.json')).json(); window.__fichas.mig(wb); }); await p.waitForTimeout(1500);
 await p.evaluate(()=>{ const g=document.querySelector('[data-impgo]'); g&&g.click(); }); await p.waitForTimeout(20000);
 await p.evaluate(()=>{ document.querySelectorAll('.ico-ov').forEach(o=>o.remove()); const v=document.getElementById('ventas'); if(v) v.hidden=true; window.__ar.open(); }); await p.waitForTimeout(2500);
 await p.evaluate(async()=>{ const b=[...document.querySelectorAll('#articulos .cp-b')].find(x=>/PREPARAR ORDEN/.test(x.textContent)); b.click(); await new Promise(r=>setTimeout(r,900)); const q=document.getElementById('plQ'); q.value='policlinica sa sr'; q.dispatchEvent(new Event('input')); await new Promise(r=>setTimeout(r,300)); document.querySelector('#plL [data-plp]').click(); });
 await p.waitForTimeout(5000);
 await p.evaluate(()=>{ const b=document.querySelector('#articulos [data-ng="view"][data-v="tab3"]'); b&&b.click(); }); await p.waitForTimeout(1500);

 let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
 const prov=await p.evaluate(()=>{ const A=window.__ar.st(); const N=Object.values(A.negs).find(x=>x&&x.lines&&x.lines.length); return N.prov; });
 // orden confirmada de 100 millones para el proveedor (simulada)
 await p.evaluate(prov=>{ const A=window.__ar.st(); const id=Object.keys(A.items)[0]; const d=new Date(); const f=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-05'; A.negs['zzpf']={id:'zzpf',prov:prov,f:f,st:'oc',lines:[{id:id,n:'X',q:1000,pvp:'100000'}],v:{[id]:{pvf:'100000'}},pol:{}}; },prov);
 await p.evaluate(()=>{ document.querySelectorAll('.ng-fbox').forEach(x=>x.remove()); }); 
 await p.evaluate(()=>{ const b=[...document.querySelectorAll('#articulos button')].find(x=>/Volver/.test(x.textContent)); }); 
 p.on('console',m=>{ if(m.type()==='error') console.log('   CONSOLE: '+m.text().slice(0,300)); }); console.log('   PFBTN: '+await p.evaluate(()=>{ const b=document.querySelector('[data-pfopen]'); return b? b.outerHTML.slice(0,160):'none'; })); await p.evaluate(()=>{ const b=document.querySelector('[data-pfopen]'); b&&b.click(); }); await p.waitForTimeout(3000); console.log('   OV: '+await p.evaluate(()=>{ const o=document.getElementById('pfOv'); return o? (o.hidden+' '+o.innerHTML.length+' '+o.style.cssText.slice(0,60)) : 'no'; }));
 ok(await p.evaluate(()=>!!document.getElementById('pfOv')&&!document.getElementById('pfOv').hidden),'🏭 se abre la ficha de proveedores');
 const lst=await p.evaluate(()=>document.getElementById('pfOv').innerText); console.log('   LST: '+lst.slice(0,400).replace(/\n/g,' / ')); console.log('   ERRS: '+errs.join('|'));
 ok(lst.indexOf(prov)>=0,'aparece solo el proveedor de las órdenes: '+prov);
 await p.evaluate(()=>{ const r=document.querySelector('#pfOv [data-pfk]'); r&&r.click(); }); await p.waitForTimeout(800);
 const fx=await p.evaluate(()=>document.getElementById('pfOv').innerText);
 ok(/Datos/.test(fx)&&/Cómo se negocia/.test(fx)&&/Retorno comercial global/.test(fx)&&/Incentivos a vendedores/.test(fx)&&/Cuánto le compramos/.test(fx),'la ficha tiene: datos, negociación, retorno, incentivos y compras');
 const tot=await p.evaluate(()=>{ const m=document.getElementById('pfOv').innerText.match(/Total histórico: ₲ ([\d.]+)/); return m?m[1]:''; });
 console.log('   total: '+tot);
 ok(/100\.000\.000/.test(tot)||+tot.replace(/\./g,'')>=100000000,'suma las compras de las órdenes confirmadas (≥ 100 M)');
 const setf=async(k,v)=>{ await p.evaluate(([k,v])=>{ const el=document.querySelector('#pfOv [data-pfv="'+k+'"]'); el.value=v; },[k,v]); };
 await setf('ret.p','2'); await setf('ret.meta','100.000.000'); await setf('pol.d1','25'); await setf('inc','Gs 2.000 por caja vendida'); await setf('neg','Prometió 30 días de crédito'); await setf('fy.ped','5.000.000'); await setf('fy.pro','3.000.000'); await setf('fy.cob','1.000.000');
 await p.evaluate(()=>document.querySelector('#pfOv [data-pf="save"]').click()); await p.waitForTimeout(1200);
 const fx2=await p.evaluate(()=>document.getElementById('pfOv').innerText);
 console.log('   '+(fx2.match(/compraste[^\n]*/)||[''])[0]); console.log('   '+(fx2.match(/Retorno 2[^\n]*/)||[''])[0]);
 ok(/meta cumplida/.test(fx2)&&/pendiente de cobrar ₲ 2\.\d{3}\.\d{3}/.test(fx2),'con 100 M y 2 %: meta cumplida, pendiente de cobrar ≈ ₲ 2 M');
 ok(/falta cobrar ₲ 2\.000\.000/.test(fx2),'🎄 fin de año: prometió 3 M, pagó 1 M → falta cobrar 2 M');
 await p.evaluate(()=>{ const s=document.querySelector('#pfOv [data-pfv="ret.per"]'); s.value='4'; document.querySelector('#pfOv [data-pf="save"]').click(); }); await p.waitForTimeout(1000);
 ok(/[Ee]ste período \(/.test(await p.evaluate(()=>document.getElementById('pfOv').innerText)),'retorno «cada 4 meses»: muestra el período (ej. septiembre a diciembre)');
 await p.evaluate(()=>document.querySelector('#pfOv [data-pf="cob"]').click()); await p.waitForTimeout(400);
 await p.evaluate(()=>{ document.querySelector('.ask-in').value='2000000'; document.querySelector('[data-ak=yes]').click(); }); await p.waitForTimeout(1200);
 const fx3=await p.evaluate(()=>document.getElementById('pfOv').innerText);
 ok(/cobrado ₲ 2\.000\.000/.test(fx3),'registrar el cobro de ₲ 2.000.000');
 const saved=await p.evaluate(()=>{ const A=window.__ar.st(); return JSON.stringify(Object.values(A.pf||{})[0]||{}); });
 ok(/"d1":"25"/.test(saved)&&/Gs 2\.000 por caja/.test(saved)&&/Prometió 30 días/.test(saved),'se guardan la negociación, los incentivos y las notas');
 await p.screenshot({path:'/tmp/claude-0/pf.png',fullPage:false});
 await p.evaluate(()=>document.querySelector('#pfOv [data-pf="x"]').click());
 // en la orden: traer la negociación de la ficha
 await p.evaluate(()=>{ const N=window.__ar.st(); }); 
 const hasUse=await p.evaluate(()=>{ const d=document.querySelector('#articulos details[data-ngdt="pol"]'); if(d) d.open=true; return !!document.querySelector('#articulos [data-pfuse]'); });
 ok(hasUse,'en la orden: botón «⬇ Traer la negociación de la ficha del proveedor»');
 if(hasUse){ await p.evaluate(()=>document.querySelector('#articulos [data-pfuse]').click()); await p.waitForTimeout(900);
  const pol=await p.evaluate(()=>{ const A=window.__ar.st(); const N=Object.values(A.negs).find(x=>x&&x.id!=='zzpf'&&x.lines&&x.lines.length&&x.pol&&x.pol.d1); return N?N.pol.d1:''; });
  ok(pol==='25','la orden recibe el desc. 1 de la ficha (25)'); }
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
