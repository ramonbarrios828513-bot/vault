// v1623: escrito nuevo arranca con el último funcionario/mes; borrador automático y «Seguir donde quedaste» después de recargar
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const prep=async()=>p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[{id:'x1',cod:'F001',n:'PRIMERA',sal:3044000,suc:'KM11',opt:{},days:{},con:{},proc:{}},{id:'x18',cod:'F018',n:'DIECIOCHO',sal:3044000,suc:'FRCO',opt:{},days:{},con:{},proc:{}}]; P.cfg.escritos=P.cfg.escritos||[]; P.cur.emp='x1'; P.cur.mon=mon; window.__pla.save&&window.__pla.save(); window.__pla.open(); await new Promise(r=>setTimeout(r,800)); });
 await prep(); await p.click('#planilla [data-rhesc]'); await p.waitForTimeout(300); await p.click('[data-esn="obj"]'); await p.waitForTimeout(400);
 await p.selectOption('[data-esf="emp"]','x18'); await p.waitForTimeout(400); const a=await p.$('.ask-ov [data-ak=no]'); if(a) await a.click();
 await p.fill('[data-ese="m0"]','25.000.000'); await p.fill('[data-ese="i0"]','777.000'); await p.waitForTimeout(1500);
 // recarga (como cuando la app se actualiza)
 await p.reload(); await p.waitForTimeout(2500); try{ await p.click('#heroPass',{timeout:2000}); await p.keyboard.type('1234'); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);}catch(e){}
 await prep(); await p.click('#planilla [data-rhesc]'); await p.waitForTimeout(400);
 chk(!!(await p.$('[data-esdraft]')),'aparece seguir donde quedaste');
 await p.click('[data-esdraft]'); await p.waitForTimeout(400);
 let r=await p.evaluate(()=>{ const o=document.querySelector('.pl-escov'); return {e:o.querySelector('[data-esf="emp"]').value, i:o.querySelector('[data-ese="i0"]').value, t:o.querySelector('.ed-doc').innerText}; });
 chk(r.e==='x18'&&/777/.test(r.i)&&/777\.000/.test(r.t),'recupera funcionario, datos y hoja '+JSON.stringify({e:r.e,i:r.i}));
 // nuevo objetivo arranca con el último funcionario
 await p.click('[data-esl]'); await p.waitForTimeout(300); await p.click('[data-esn="obj"]'); await p.waitForTimeout(400);
 r=await p.evaluate(()=>document.querySelector('.pl-escov [data-esf="emp"]').value); chk(r==='x18','nuevo arranca con el último funcionario: '+r);
 // guardar borra el borrador
 await p.click('[data-ess]'); await p.waitForTimeout(200); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(300); await p.click('[data-esl]'); await p.waitForTimeout(300);
 chk(!(await p.$('[data-esdraft]')),'después de guardar no queda borrador');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
