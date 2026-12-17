// v1752 · 📤 exportar Gestión de cheques y gastos en un archivo para el Sistema Grupo Nissi
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const W of [1366,360]) { const {b,p,errs}=await setup({vp:{width:W,height:900},ctx:{acceptDownloads:true}});
 await p.evaluate(()=>{ const T=window.__tes.st(); T.chq.push({id:'z1',cta:'Basa-G',num:'15651071',prov:'QUIMFA SA',monto:436000000,co:'2026-12-20',st:'pend',obs:'tarjeta 4111 1111 1111 1111'}); T.chqras.push({id:'k9',cta:'Basa-G',ini:15651071,fin:15651120}); window.__tes.ui.tab='imp'; window.__tes.open(); }); await p.waitForTimeout(1200);
 ok(await p.$('#tesoreria [data-tesgnx]'), W+' está el botón Exportar para el Sistema Grupo Nissi');
 const [dl]=await Promise.all([p.waitForEvent('download'), p.click('#tesoreria [data-tesgnx]')]); const f=await dl.path(); const J=JSON.parse(require('fs').readFileSync(f,'utf8')); if(W===1366) require('fs').copyFileSync(f,'/home/claude/gnt/bexp.json');
 ok(J.formato==='gn-cheques-gastos' && Array.isArray(J.tes.chq) && J.tes.chq.some(c=>c.id==='z1') && J.tes.chqras.some(r=>r.id==='k9') && J.tes.cfg, W+' el archivo trae cheques, chequeras y ajustes');
 ok(/\.json$/.test(dl.suggestedFilename()) && !/4111 1111/.test(JSON.stringify(J)), W+' nombre .json y sin números de tarjeta');
 ok(!errs.length, W+' sin errores '+errs.join(' | ')); await b.close(); }
 console.log(fail?'fallas '+fail:'TODO OK'); })().catch(e=>{ console.log('✘ Error '+e.message); process.exit(1); });
