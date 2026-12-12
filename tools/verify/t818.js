// v1664: 🚫 anular la clave anterior — no entra más en este aparato; la actual sí; no deja anular la actual
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:768}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 await p.evaluate(()=>window.__pwOldOpen()); await p.waitForTimeout(300);
 await p.fill('#pwoV','1234'); await p.click('[data-pwo="go"]'); await p.waitForTimeout(300);
 chk(/AHORA/.test(await p.innerText('#pwoH')),'no deja anular la actual');
 await p.fill('#pwoV','4321'); await p.click('[data-pwo="go"]'); await p.waitForTimeout(600);
 chk(await p.evaluate(()=>window.__pwOldHit('4321')),'quedó anulada'); chk(!(await p.evaluate(()=>window.__pwOldHit('1234'))),'la actual no');
 await p.waitForTimeout(1500); await p.reload(); await p.waitForTimeout(3000);
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 await p.click('#heroPass'); await p.keyboard.type('4321'); await p.click('#heroGo'); await p.waitForTimeout(1500);
 const hint=await p.innerText('#heroHint').catch(()=>''); chk(/ANTERIOR/.test(hint),'la anterior no entra: '+hint);
 await p.click('#heroPass'); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await p.keyboard.type('1234'); await p.click('#heroGo'); await p.waitForTimeout(2500);
 chk(await p.evaluate(()=>!!(window.__vaultOpen&&window.__vaultOpen())),'la actual entra');
 console.log(ok?'✅ t818 ok':'❌ t818'); await b.close(); process.exit(ok?0:1); })();
