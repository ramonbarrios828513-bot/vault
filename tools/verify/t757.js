// v1553 · pedido del dueño: en la Ciudad, Ateneo → sala «🗳️ Política» con el Manual del político y el libro «Cómo estudiar política paso a paso» (escuchar / estudiar en el Lector) y «Mi avance» de 12 semanas
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1280,height:800}});
 await p.evaluate(()=>window.__ateneo.goSala('politica')); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{ const s=document.getElementById('atS-politica'); const nav=[...document.querySelectorAll('#ateneo nav button')].map(b=>b.textContent); return {vis:!!(s&&!s.hidden&&s.offsetParent), nav:nav.join('|'), caps:s?s.querySelectorAll('details.pol-cap').length:0, sem:s?s.querySelectorAll('[data-polsem]').length:0, txt:s?s.textContent:'' }; });
 ok(r.vis,'la sala Política se abre'); ok(/Política/.test(r.nav),'aparece en el menú del Ateneo: '+r.nav);
 ok(r.caps===20,'trae los 11 capítulos del Manual y las 9 partes del libro de estudio ('+r.caps+')'); ok(r.sem===12,'«Mi avance» tiene 12 semanas');
 ok(/Nepotismo/.test(r.txt)&&/de tres a cinco años/.test(r.txt)&&/Rubén Rubín/.test(r.txt),'el contenido está (nepotismo, corrección de la pena, caso de estudio)');
 ok(!/Ramón Barrios/.test(r.txt),'sin nombres de la familia en el texto');
 await p.evaluate(()=>{ document.querySelector('#atS-politica details.pol-cap').open=true; }); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>!!document.querySelector('#atS-politica details.pol-cap [data-mesa]')&&!!document.querySelector('#atS-politica details.pol-cap [data-study]')),'cada capítulo tiene 🎓 Mesa de estudio y 📖 Abrir en el Lector');
 await p.click('#atS-politica [data-polsem="1"]'); await p.waitForTimeout(400);
 const av=await p.evaluate(()=>({ls:localStorage.getItem('at-pol-av'), h:document.querySelector('#atS-politica .pol-av > b').textContent}));
 ok(/"1"/.test(av.ls)&&/1 de 12/.test(av.h),'marcar la semana 1 queda guardado: '+av.h);
 await p.evaluate(()=>{ window.__ateneo.goSala('leyes'); window.__ateneo.goSala('politica'); }); await p.waitForTimeout(800);
 ok(await p.evaluate(()=>document.querySelector('#atS-politica [data-polsem="1"]').checked),'al volver, la semana 1 sigue marcada');
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 await b.close(); if(fail){ console.log('t757 FALLA'); process.exit(1); } })();
