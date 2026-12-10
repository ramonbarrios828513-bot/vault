// v1639: saldo en contra → «Pasar a <mes siguiente>»: todo junto (por defecto) o en cuotas; se descuenta el mes siguiente; fila amarilla; recibo dice dónde se descuenta; quitar
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const yes=async()=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=2;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:1}}}); P.emps[0].con={[mon]:[{t:'-',n:'Adelanto de salario',m:5000000}]}; P.cur.emp='e2'; P.cur.mon=mon; P.cur.lst=true; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); window.__docs=[]; Object.defineProperty(HTMLIFrameElement.prototype,'srcdoc',{set(v){window.__docs.push(v);},configurable:true}); });
 const neg=await p.evaluate(()=>-window.__pla.calc(window.__pla.st().emps[0],'2026-11',window.__pla.st().cfg).neto); console.log('neg',neg);
 const bt=await p.$('#planilla .pl-lst [data-plneg="1"][data-id="e1"]'); chk(!!bt,'botón pasar'); chk(!(await p.$('#planilla .pl-lst [data-plneg][data-id="e2"]')),'no en positivo');
 chk(/diciembre 2026/.test(await bt.textContent()),'dice diciembre');
 await bt.click(); await p.waitForTimeout(300); await p.click('[data-ngq="3"]'); await p.click('[data-ng="ok"]'); await yes(); await yes(); await p.waitForTimeout(900); const pg=await p.evaluate(()=>window.__docs.pop()||''); chk(/PAGARÉ A LA ORDEN/.test(pg)&&/FUNC 1/.test(pg)&&/28 de febrero de 2027/.test(pg)&&/3 cuotas/.test(pg),'pagaré con vencimiento de la última cuota');
 let r=await p.evaluate(()=>{ const P=window.__pla.st(), E=P.emps[0]; const d=(E.debts||[])[0]; const R12=window.__pla.calc(E,'2026-12',P.cfg); return {d, y:document.querySelector('#planilla .pl-lst tr[data-plid="e1"]').classList.contains('pl-rowpg'), dic:JSON.stringify(R12.X&&R12.X.D||[]), cur:P.cur.emp}; });
 console.log(JSON.stringify(r).slice(0,600));
 chk(r.d&&r.d.start==='2026-12'&&r.d.total===Math.round(neg)&&r.d.cuota===Math.ceil(Math.round(neg)/3),'deuda en 3 cuotas desde dic'); chk(r.y,'fila amarilla'); chk(/Saldo negativo de noviembre 2026/.test(r.dic),'aparece en diciembre'); chk(r.cur==='e2','no abrió el funcionario');
 await p.click('#planilla .pl-lst [data-plrecl="e1"]'); await p.waitForTimeout(400); await p.click('text=Imprimir BORRADOR'); await p.waitForTimeout(1200);
 const h=await p.evaluate(()=>window.__docs.pop()||''); chk(/CONCILIADO Y PAGADO/.test(h)&&/₲ 0/.test(h)&&/totalidad/.test(h)&&/se descuenta en 3 cuotas de ₲ [0-9.]* desde diciembre 2026/.test(h),'recibo dice conciliado y cuotas'); await p.click('#planilla .pl-lst [data-plpgr="e1"]'); await p.waitForTimeout(700); chk(/PAGARÉ/.test(await p.evaluate(()=>window.__docs.pop()||'')),'reimprimir pagaré');
 await p.click('#planilla .pl-lst [data-plneg="0"][data-id="e1"]'); await yes(); await yes(); await p.waitForTimeout(500);
 chk(await p.evaluate(()=>!(window.__pla.st().emps[0].debts||[]).length),'quitar borra');
 await p.click('#planilla .pl-lst [data-plneg="1"][data-id="e1"]'); await p.waitForTimeout(300); await p.click('[data-ng="ok"]'); await yes(); await yes(); await p.waitForTimeout(500);
 r=await p.evaluate(()=>window.__pla.st().emps[0].debts[0]); chk(r.cuota===r.total&&r.start==='2026-12'&&r.venc==='2026-12-31','por defecto todo en diciembre, vence 31/12');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
