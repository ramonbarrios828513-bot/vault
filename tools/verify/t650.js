// v1377 · producto SIN STOCK: pregunta «¿vender igual?» con motivo (si no está bloqueado) · bloqueado: no deja
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 const id=await p.evaluate(()=>{ window.__ssTest=1; window.__vt.open(); const V=window.__vt.st(); V.open=true; V.iniAt=Date.now(); V.finAt=0; V.stock={GS:{},BRL:{},USD:{}}; V.vendAct='Ana'; V.sinStk=''; const id='vass1'; V.arts[id]={id,n:'Sin Stock Prueba',pvp:10000,costo:6000,u:1,bar:['7800000000017'],grp:'General'}; V.pres[id]=[{id:'caja'}]; V.stk[id]=0; V.sold[id]=0; window.__vt.open(); return id; });
 await p.waitForTimeout(300); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.vt-aut,.ask-ov').forEach(o=>o.remove()));
 const scan=async()=>{ await p.fill('#vtQ','7800000000017'); await p.press('#vtQ','Enter'); await p.waitForTimeout(900); };
 const lines=()=>p.evaluate(()=>{ const V=window.__vt.st(); const t=V.tabs.find(t=>t.id===V.cur)||V.tabs[0]; return t.lines.filter(l=>l.aid==='vass1').reduce((a,l)=>a+l.q,0); });
 await scan(); let txt=await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov')].pop(); return o?o.innerText:''; });  ok(/PRODUCTO SIN STOCK/.test(txt)&&/vendés igual/.test(txt)&&await lines()===0,'al leer la barra: «⚠️ PRODUCTO SIN STOCK ¿vendés igual?» y todavía no se agrega');
 await p.click('[data-ssok]'); await p.waitForTimeout(200); ok(/Elegí el motivo/.test(await p.evaluate(()=>document.querySelector('[data-ssmsg]').textContent)),'sin motivo no deja');
 await p.click('input[name="ssm"][value="0"]'); await p.fill('[data-sso]','Distrimed llega mañana'); await p.click('[data-ssok]'); await p.waitForTimeout(400);
 const mv=await p.evaluate(()=>window.__vt.st().movs.filter(m=>m.k==='sinstk').pop()); ok(await lines()===1&&mv&&/factura/.test(mv.mot)&&/Distrimed/.test(mv.mot)&&mv.quien==='Ana','✅ vender igual: se agrega y queda anotado el motivo y quién → '+(mv&&mv.mot));
 await scan(); ok(await lines()===2&&!await p.evaluate(()=>!!document.querySelector('[data-ssok]')),'el segundo del mismo producto en la misma venta no vuelve a preguntar');
 await p.evaluate(()=>{ const V=window.__vt.st(); V.sinStk='bloq'; const t=V.tabs.find(t=>t.id===V.cur)||V.tabs[0]; t.lines=[]; t.ssOk={}; window.__vt.open(); }); await p.waitForTimeout(300);
 await scan(); txt=await p.evaluate(()=>{ const o=[...document.querySelectorAll('.ico-ov')].pop(); return o?o.innerText:''; }); ok(/NO TIENE STOCK/.test(txt)&&/No se puede vender/.test(txt)&&await lines()===0,'⛔ con la regla «Bloquear» no deja vender y lo dice en grande');
 ok(!errs.length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
