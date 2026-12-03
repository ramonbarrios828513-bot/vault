// v1477 · ancla de fila: al aplicar algo en el feriado 8/12 (menú, desplegable de feriado, horas) la fila NO salta
const setup=require('./rvlib.js');
(async()=>{ let fail=0, base=null; const chk=async(m)=>{ const v=parseInt(await pos()); if(base==null) base=v; const okk=Math.abs(v-base)<=8; console.log((okk?'✔':'✘ FALLA')+' '+m+' fila en '+v+' (antes '+base+')'); if(!okk) fail++; };
 const {b,p,errs}=await setup({vp:{width:1366,height:800},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[0]; E.solo=true; E.days=E.days||{}; E.days['2026-12']={}; P.cur.emp=E.id; P.cur.mon='2026-12'; window.__pla.open(); }); await p.waitForTimeout(1500);
 const pos=()=>p.evaluate(()=>{ const r=document.querySelector('#planilla .pl-tb > .pl-r[data-d="8"]'); const b=r.getBoundingClientRect(); const sc=[...document.querySelectorAll('*')].filter(e=>e.scrollTop>0).map(e=>(e.id||e.className).toString().slice(0,20)+':'+e.scrollTop); return Math.round(b.top)+' '+sc.join(',')+' focus='+(document.activeElement&&document.activeElement.closest('.pl-r')?document.activeElement.closest('.pl-r').dataset.d:'-'); });
 const st=p.locator('#planilla .pl-tb > .pl-r[data-d="8"] select.pl-st'); await st.scrollIntoViewIfNeeded(); await p.evaluate(()=>document.querySelector('#planilla .pl-tb > .pl-r[data-d="8"]').scrollIntoView({block:'center'})); await p.waitForTimeout(400);
 const opts=await st.evaluate(s=>[...s.options].map(o=>o.value)); console.log('opts',opts.join(','));
 for (const v of ['trab','trabnp','trab','']) { if(!opts.includes(v)) continue;  await p.locator('#planilla .pl-tb > .pl-r[data-d="8"] select.pl-st').selectOption(v); for (const t of [100,500,1500]) { await p.waitForTimeout(t);  } await chk('menú '+(v||'vacío')); if(await p.$('.ask-ov')) { console.log('  pregunta:',(await p.$eval('.ask-ov',e=>e.innerText)).slice(0,80)); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(1200); console.log('  tras Sí',await pos()); } }
 const fs=p.locator('#planilla .pl-tb > .pl-r[data-d="8"] .pl-fsel'); const fo=await fs.evaluate(s=>[...s.options].map(o=>o.value)); console.log('fsel',fo.join(','));
 for (const v of ['fp','fs']) { console.log('fsel antes',v,await pos()); await fs.selectOption(v); await p.waitForTimeout(1500); await chk('desplegable feriado '+v); }
 for (const k of ['e','s']) { const i=p.locator('#planilla .pl-tb > .pl-r[data-d="8"] input[data-k="'+k+'"]'); console.log('tecleo',k,await pos()); await i.click(); await i.fill(k==='e'?'15:00':'23:00'); await p.keyboard.press('Tab'); await p.waitForTimeout(1500); await chk('tecleo '+k); }
 if(errs.length){fail++;console.log('✘ errores',errs[0]);}
 console.log(fail?'fallas '+fail:'OK t708'); process.exitCode=fail?1:0; console.log('errs',errs.slice(0,2)); await b.close(); })();
