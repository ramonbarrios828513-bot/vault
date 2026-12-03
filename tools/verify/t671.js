// v1419 · cheque con proveedor nuevo: se carga solo con el nombre, pregunta antes y avisa si se parece a uno existente
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768}});
 await p.evaluate(()=>{ window.__tes.open(); }); await p.waitForTimeout(500);
 await p.evaluate(()=>[...document.querySelectorAll('#tesoreria button')].find(x=>/Cargar cheques nuevos/.test(x.textContent)).click()); await p.waitForTimeout(600);
 const fill=async(np,nn,nm)=>p.evaluate(([np,nn,nm])=>{ const v=(id,x)=>{ const e=document.getElementById(id); e.value=x; e.dispatchEvent(new Event('input',{bubbles:true})); }; v('tesNP',np); v('tesNN',nn); v('tesNM',nm); v('tesNF','2026-12-20'); v('tesNE','2026-12-01'); document.querySelector('[data-tes="simSave"]').click(); },[np,nn,nm]);
 const ask=()=>p.evaluate(()=>{ const a=document.querySelector('.ask-ov'); return a?a.innerText:''; });
 const n0=await p.evaluate(()=>window.__tes.st().chq.length);
 await fill('GRAFICA DEL ESTE','990001','1500000'); await p.waitForTimeout(400);
 const a1=await ask(); ok(/no está en tus proveedores/.test(a1)&&/Alcanza con el nombre/.test(a1),'proveedor nuevo: pregunta si lo registro, solo con el nombre');
 await p.evaluate(()=>document.querySelector('.ask-ov [data-ak=yes], [data-cf=yes]').click()); await p.waitForTimeout(900);
 const c1=await p.evaluate(()=>{ const T=window.__tes.st(); return T.chq.length+'|'+(T.chq.find(c=>c.num==='990001')||{}).prov; });
 ok(c1===(n0+1)+'|GRAFICA DEL ESTE','se guardó el cheque con el proveedor nuevo: '+c1);
 await fill('GRAFICA DEL ESTE SA','990002','800000'); await p.waitForTimeout(900);
 const c2=await p.evaluate(()=>(window.__tes.st().chq.find(c=>c.num==='990002')||{}).prov);
 ok(!(await ask())&&c2==='GRAFICA DEL ESTE','«GRAFICA DEL ESTE SA» se une solo con «GRAFICA DEL ESTE» (no duplica): '+c2);
 await fill('GRAFICA DEL ESTEE','990004','700000'); await p.waitForTimeout(400);
 const a2=await ask(); ok(/Sí, es «GRAFICA DEL ESTE»/.test(a2)&&/No, es otro/.test(a2)&&/Volver a corregir/.test(a2),'con un error de tipeo («ESTEE») pregunta con 3 botones: Sí es / No, es otro / Corregir');
 await p.evaluate(()=>document.querySelector('.np-ov [data-npk="0"]').click()); await p.waitForTimeout(900);
 const c4=await p.evaluate(()=>(window.__tes.st().chq.find(c=>c.num==='990004')||{}).prov);
 ok(c4==='GRAFICA DEL ESTE','con «Sí» usa el nombre que ya existe: '+c4);
 await fill('GRAFICA DEL ESTE','990003','500000'); await p.waitForTimeout(700);
 ok(!(await ask()),'si ya existe, no pregunta nada');
 // el caso de Ramón: «GRAMON PARAGUAY SA» no se parece a «RAMON»
 await fill('RAMON','990010','100000'); await p.waitForTimeout(400); await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes], [data-cf=yes]'); y&&y.click(); }); await p.waitForTimeout(800);
 await fill('GRAMON PARAGUAY SA','990011','11397925'); await p.waitForTimeout(400);
 const a5=await ask(); ok(/no está en tus proveedores/.test(a5)&&!/RAMON»/.test(a5.replace('GRAMON','')),'«GRAMON PARAGUAY SA» ya NO se confunde con «RAMON»: lo trata como nuevo');
 await p.evaluate(()=>document.querySelector('.ask-ov [data-ak=yes], [data-cf=yes]').click()); await p.waitForTimeout(900);
 ok(await p.evaluate(()=>(window.__tes.st().chq.find(c=>c.num==='990011')||{}).prov)==='GRAMON PARAGUAY SA','se guarda como «GRAMON PARAGUAY SA»');
 // «No, es otro» funciona
 await fill('GRAFICA DEL ESTA','990012','100000'); await p.waitForTimeout(400);
 if(await p.evaluate(()=>!!document.querySelector('.np-ov'))){ await p.evaluate(()=>document.querySelector('.np-ov [data-npk="new"]').click()); await p.waitForTimeout(900); }
 ok(await p.evaluate(()=>(window.__tes.st().chq.find(c=>c.num==='990012')||{}).prov)==='GRAFICA DEL ESTA','«🆕 No, es otro» lo registra con el nombre escrito');
 ok(!errs.length,'sin errores JS '+errs.join('|'));
 await b.close(); process.exit(fail?1:0); })();
