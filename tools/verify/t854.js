// v1706 · cuenta reactivada no vuelve a quedar desvinculada al espejar con otro aparato (gana el cambio más nuevo de CADA cuenta) · 🗑️ «Ya no existe» la saca de la lista sin borrar historial
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
const yes=async p=>{ await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(400); };
(async()=>{ const {b,p,errs}=await setup({vp:{width:390,height:844}});
 await p.evaluate(()=>{ const T=window.__tes.st(); T.sal.push({cta:'Basa-G',f:'2026-12-15',m:61701893},{cta:'Ueno-R',f:'2026-11-01',m:1000}); T.cfg=T.cfg||{}; T.cfg.ctaOff={'Ueno-R':'2026-11-18','Basa-G':'2026-12-15'}; window.__tes.ui.tab='sal'; window.__tes.open(); }); await p.waitForTimeout(1000);
 // la notebook (otro aparato) guardó su tesorería DESPUÉS, con Basa-G todavía desvinculada (versión vieja, sin horas por cuenta)
 const notebook=await p.evaluate(()=>JSON.parse(JSON.stringify(window.__memcGet())));
 await p.evaluate(()=>document.querySelector('#tesoreria [data-ctaon="Basa-G"]').click()); await p.waitForTimeout(300); await yes(p);
 ok(await p.evaluate(()=>!window.__tes.st().cfg.ctaOff['Basa-G']),'reactivada en este aparato');
 const r=await p.evaluate((NB)=>{ const L=JSON.parse(JSON.stringify(window.__memcGet())); NB.__mt=Object.assign({},NB.__mt||{}); NB.__mt.tes=Date.now()+60000; /* el otro aparato guardó más tarde */ const M=window.__memcMerge(L,NB); return {off:!!(M.tes.cfg.ctaOff||{})['Basa-G'], ueno:!!(M.tes.cfg.ctaOff||{})['Ueno-R']}; },notebook);
 ok(!r.off,'al espejar con la notebook (que guardó después) Basa-G sigue ACTIVA'); ok(r.ueno,'Ueno-R sigue desvinculada');
 await p.evaluate(()=>{ window.__tes.ui.tab='sal'; window.__tes.open(); }); await p.waitForTimeout(500);
 await p.evaluate(()=>document.querySelector('#tesoreria [data-ctagone="Ueno-R"]').click()); await p.waitForTimeout(200); ok(await p.evaluate(()=>/Tocá otra vez/.test(document.querySelector('#tesoreria [data-ctagone="Ueno-R"]').textContent) && !document.querySelector('.ask-ov')),'1.er toque: el botón pide tocar otra vez'); await p.evaluate(()=>document.querySelector('#tesoreria [data-ctagone="Ueno-R"]').click()); await p.waitForTimeout(300); await yes(p);
 const g=await p.evaluate(()=>{ const T=window.__tes.st(); return {gone:!!T.cfg.ctaGone['Ueno-R'], hist:T.sal.some(x=>x.cta==='Ueno-R'), ban:!!document.querySelector('#tesoreria [data-ctaon="Ueno-R"]')}; });
 ok(g.gone&&g.hist&&!g.ban,'🗑️ Ueno-R ya no aparece en el aviso y su historial queda guardado '+JSON.stringify(g));
 await p.evaluate(()=>{ const T=window.__memcGet().tes; T.cfg.ctaOff['Basa-G']='2026-12-15'; delete T.cfg.ctaGone['Ueno-R']; /* el espejo trae marcas viejas sueltas */ window.__tes.open(); }); await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!document.querySelector('#tesoreria [data-ctaon="Basa-G"]') && !document.querySelector('#tesoreria [data-ctaon="Ueno-R"]')),'aunque el espejo traiga una marca vieja, manda el estado con hora (Basa-G activa, Ueno-R eliminada)');
 await p.evaluate(()=>{ const T=window.__memcGet().tes; T.cfg.ctaSt['Basa-G'].st='off'; T.cfg.ctaSt['Basa-G'].t=1; delete T.cfg.ctaSt['Basa-G'].m; T.cfg.ctaOff['Basa-G']='2026-12-15'; window.__tes.open(); }); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!!document.querySelector('#tesoreria [data-ctaon="Basa-G"]')),'una marca automática vieja no manda: se ve lo que hay (desvinculada) hasta que se decida a mano');
 await p.evaluate(()=>document.querySelector('#tesoreria [data-ctaon="Basa-G"]').click()); await p.waitForTimeout(300); await p.evaluate(()=>{ const y=document.querySelector('.ask-ov [data-ak=yes]'); y&&y.click(); }); await p.waitForTimeout(400);
 await p.evaluate(()=>{ const T=window.__memcGet().tes; T.cfg.ctaOff['Basa-G']='2026-12-15'; window.__tes.open(); }); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>!document.querySelector('#tesoreria [data-ctaon="Basa-G"]')),'reactivada a mano: aunque vuelva la marca vieja, sigue activa');
 ok(!errs.length,'sin errores '+errs.join('|')); console.log(fail?'❌ t854':'✅ t854'); await b.close(); })();
