// v1533 · al terminar la salida, el día siguiente sube a la vista aunque la que se desplace sea la página (app instalada) y no la planilla
const setup=require('./rvlib.js'); let fail=0;
(async()=>{ for (const WIN of [0,1]) { const {b,p,errs}=await setup({vp:{width:1280,height:620},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[3]; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={}; window.__pla.save&&window.__pla.save(); window.__pla.open(); }); await p.waitForTimeout(2000);
 if (WIN) { await p.addStyleTag({content:'#planilla{overflow:visible!important;height:auto!important;max-height:none!important;position:static!important;inset:auto!important}html,body{overflow:auto!important;height:auto!important}'}); await p.waitForTimeout(300); }
 const days=(await p.evaluate(()=>[...document.querySelectorAll('#planilla .pl-tb > .pl-r[data-d]')].filter(r=>r.querySelector('input[data-k="e"]')&&!r.querySelector('input[data-k="e"]').disabled&&!r.classList.contains('pl-lk')).map(r=>r.dataset.d))).slice(0,4);
 const first='#planilla .pl-r[data-d="'+days[0]+'"] input[data-k="e"]'; await p.evaluate((s)=>document.querySelector(s).scrollIntoView({block:'center'}),first); await p.waitForTimeout(300); await p.focus(first);
 for (let i=0;i<days.length-1;i++) { const d=days[i];
  await p.keyboard.type('1352'); await p.waitForTimeout(300); await p.focus('#planilla .pl-r[data-d="'+d+'"] input[data-k="s"]'); await p.waitForTimeout(200); await p.keyboard.type('2212'); await p.waitForTimeout(200); await p.keyboard.press('Enter'); await p.waitForTimeout(900);
  const nx=days[i+1], r=await p.evaluate((d)=>{ const q=document.querySelector('#planilla .pl-tb > .pl-r[data-d="'+d+'"]').getBoundingClientRect(); const a=document.activeElement; return {top:Math.round(q.top), bot:Math.round(q.bottom), f:a.dataset.k+'@'+(a.closest('.pl-r')||{dataset:{}}).dataset.d}; },nx);
  const good = r.f==='e@'+nx && r.top>=40 && r.bot<=620; if(!good) fail++;
  console.log((good?'✔':'✘'),(WIN?'página':'planilla'),'día',nx,'quedó',r.top+'..'+r.bot,'cursor',r.f); }
 if (errs.length) { fail++; console.log('errores', errs.join('|')); } await b.close(); }
 console.log(fail?'HAY FALLAS':'TODO OK'); process.exit(fail?1:0); })();
