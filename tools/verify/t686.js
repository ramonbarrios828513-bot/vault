// v1454 · cámara: sin teclado encima, botones arriba visibles en celular, 🔍 Acercar 1×→2×→3×
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:412,height:560}});
 await p.evaluate(()=>{ const c=document.createElement('canvas'); c.width=640; c.height=480; const g=c.getContext('2d'); setInterval(()=>{ g.fillStyle='#888'; g.fillRect(0,0,640,480); },100); navigator.mediaDevices.getUserMedia=async()=>c.captureStream(10); const i=document.createElement('input'); i.id='tq'; document.body.appendChild(i); i.focus(); window.__barCamTo('#tq','Probar'); });
 await p.waitForTimeout(900);
 ok(await p.evaluate(()=>document.activeElement.id!=='tq'),'al abrir la cámara se cierra el teclado (el campo pierde el foco)');
 for (const sel of ['[data-bcz]','[data-bct]','#barCamOv [data-x]']) { const bb=await p.$eval(sel,e=>{ const r=e.getBoundingClientRect(); return [r.top,r.bottom]; }); ok(bb[0]>=0&&bb[1]<=560,'botón visible en pantalla chica: '+sel+' '+bb.map(Math.round)); }
 await p.click('[data-bcz]'); ok((await p.innerText('[data-bczv]'))==='2×','🔍 Acercar pasa a 2×'); await p.click('[data-bcz]'); await p.click('[data-bcz]'); ok((await p.innerText('[data-bczv]'))==='1×','vuelve a 1× después de 3×');
 await p.evaluate(()=>document.getElementById('tq').focus()); await p.waitForTimeout(500); ok(await p.evaluate(()=>document.activeElement.id!=='tq'),'mientras la cámara está abierta no vuelve a salir el teclado');
 await p.click('#barCamOv [data-x]'); await p.waitForTimeout(200); ok(!(await p.$('#barCamOv')),'Cancelar cierra la cámara');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | ')); await b.close(); process.exit(fail?1:0); })();
