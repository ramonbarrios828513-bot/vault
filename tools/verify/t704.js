// v1474: marcar Asistió en domingos 1/15/29 (modo sin cargar fechas) no traba las otras fechas; media carga sí traba
const setup=require('./rvlib.js');
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1}); let ok=true; const F=(m)=>{ok=false;console.log('FAIL',m);};
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[0]; E.solo=true; for(let k=0;k<7;k++) E.sch[k]={e:'06:30',s:'15:30',off:k===0}; E.days=E.days||{}; E.days['2026-11']={}; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); });
 await p.waitForTimeout(1200);
 for (const d of ['1','15','29']) { const s=p.locator('#planilla .pl-tb > .pl-r[data-d="'+d+'"] select.pl-st'); await s.scrollIntoViewIfNeeded(); await s.click(); await p.keyboard.press('Escape'); await s.selectOption('trab'); await p.waitForTimeout(600); if(await p.$('.ask-ov')) { F('pregunta al marcar domingo '+d); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(400);} }
 const st=await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps.find(e=>e.id===P.cur.emp); return ['1','15','29'].map(d=>!!(E.days['2026-11'][d]||{}).trab); }); if(st.join()!=='true,true,true') F('domingos no quedaron: '+st);
 const i28=p.locator('#planilla .pl-tb > .pl-r[data-d="28"] input[data-k="e"]'); await i28.scrollIntoViewIfNeeded(); await i28.click(); await p.waitForTimeout(500); if(await p.$('.ask-ov')) F('pregunta al tocar sábado 28');
 await i28.fill('07:00'); const c28=p.locator('#planilla .pl-tb > .pl-r[data-d="28"] input[data-k="sd"]'); await c28.click(); await c28.fill('11:00'); await p.waitForTimeout(300);
 const i30=p.locator('#planilla .pl-tb > .pl-r[data-d="30"] input[data-k="e"]'); await i30.scrollIntoViewIfNeeded(); await i30.click(); await p.waitForTimeout(700); if(!(await p.$('.ask-ov'))) F('fecha con horas tecleadas no avisó'); else console.log('aviso al teclear horas OK');
 console.log(ok?'OK t704':'t704 FALLA', errs.slice(0,2)); await b.close(); process.exit(ok?0:1); })();
