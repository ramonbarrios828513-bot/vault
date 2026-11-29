// v1386 · también: impresora ya autorizada se reconecta SOLA (getDevices) sin elegirla de nuevo · v1373 · la remesa con «guardar + imprimir» sale por la impresorita aunque se haya desconectado (se reconecta sola)
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}}); await p.evaluate(()=>{ window.__rcTest=1; });
 await p.evaluate(()=>{ window.__vt.open(); const V=window.__vt.st(); V.open=false; V.sales=[]; V.movs=[]; V.vendAct='Ana'; V.pr=V.pr||{}; V.pr.rc={gen:{fin:'23:59',antes:10,tol:5,min50:2,max50:4}}; V.suc=''; window.__vt.open(); }); await p.waitForTimeout(300);
 await p.evaluate(()=>{ window.__btBytes=[]; const ch={properties:{writeWithoutResponse:true,write:true},writeValueWithoutResponse:(v)=>{ window.__btBytes.push(...v); return Promise.resolve(); }}; const gatt={connected:false,connect(){ this.connected=true; window.__btDisc=()=>{ gatt.connected=false; }; return Promise.resolve({getPrimaryServices:()=>Promise.resolve([{getCharacteristics:()=>Promise.resolve([ch])}])}); }}; Object.defineProperty(navigator,'bluetooth',{value:{requestDevice:()=>Promise.resolve({name:'Printer001',gatt,addEventListener(){}}),getDevices:()=>Promise.resolve([{name:'Printer001',gatt,addEventListener(){}}])},configurable:true}); });
 await p.click('#ventas [data-vt="ini"]'); await p.waitForTimeout(300);
 for (const [k,v] of [['GS:100000','2'],['GS:50000','6'],['GS:1000','10'],['USD:20','1']]) { await p.fill('.vt-cnt [data-vn="'+k+'"]',v); await p.dispatchEvent('.vt-cnt [data-vn="'+k+'"]','change'); } await p.waitForTimeout(200); await p.click('.vt-cnt [data-vc="ok"]'); await p.waitForTimeout(500);
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 await p.evaluate(()=>{ const V=window.__vt.st(); V.pr.btNm='Printer001'; });
 await p.evaluate(()=>{ const V=window.__vt.st(); V.remSince=Date.now()-6*60000; const t=V.tabs[0]; V.cur=t.id; t.lines=[{aid:'m1',n:'X',q:1,pvp:1000,uq:1,nodesc:true,val:true}]; window.__vt.open(); }); await p.waitForTimeout(300); await p.click('#ventas [data-vt="cobrar"]'); await p.waitForTimeout(600);
 await p.evaluate(()=>{ window.__noAutoPk=1; window.__btBytes.length=0; /* la impresora se durmió */ const d=[...document.querySelectorAll('x')]; }); await p.evaluate(()=>{ navigator.bluetooth; });
 await p.evaluate(()=>{ /* simular desconexión */ window.__btDisc && window.__btDisc(); });
 await p.click('.vt-cnt [data-vc="ok"]'); await p.waitForTimeout(500); await p.click('[data-pk="pr"]'); await p.waitForTimeout(1500);
 const txt=await p.evaluate(()=>String.fromCharCode(...window.__btBytes.filter(c=>c>=32&&c<127||c===10)));
 ok(/REMESA/.test(txt)&&/TOTAL/.test(txt)&&/100\.000/.test(txt),'🏦 la remesa salió por la impresorita ('+txt.length+' letras)');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
