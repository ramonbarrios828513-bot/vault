// v1674: una clave vieja que abre un archivo viejo pero NO los datos del aparato no entra
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:768}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const enc=await window.__tEnc({text:'viejo'},'4321'); window.__tMatPush({id:'old1',name:'viejo',locked:true,enc,mt:Date.now()+5000}); });
 await p.waitForTimeout(1500); await p.reload(); await p.waitForTimeout(3000); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 await p.click('#heroPass'); await p.keyboard.type('4321'); await p.click('#heroGo'); await p.waitForTimeout(2000);
 const hint=await p.innerText('#heroHint').catch(()=>''); chk(/ANTERIOR/.test(hint),'la vieja no entra: '+hint); chk(!(await p.evaluate(()=>!!(window.__vaultOpen&&window.__vaultOpen()))),'no abrió');
 await p.click('#heroPass'); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await p.keyboard.type('1234'); await p.click('#heroGo'); await p.waitForTimeout(2500);
 chk(await p.evaluate(()=>!!(window.__vaultOpen&&window.__vaultOpen())),'la actual entra');
 console.log(ok?'✅ t824 ok':'❌ t824'); await b.close(); process.exit(ok?0:1); })();
