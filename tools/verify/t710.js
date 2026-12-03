// v1480 · ficha «Turno y datos»: ⑩ IPS (con/sin) + ⑪ cómo cobra (factura legal / de tercero / sin factura); con IPS, domingos/feriados/extras van en otros pagos; el tilde ⑨ tiene su texto
const setup=require('./rvlib.js');
let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900},pla:1});
 await p.evaluate(()=>window.__pla.open()); await p.waitForTimeout(800);
 await p.evaluate(()=>{ const P=window.__pla.st(); const E=P.emps[1]; E.mod='ips'; P.cur.emp=E.id; P.cur.mon='2026-11'; window.__pla.open(); }); await p.waitForTimeout(1200);
 const open=async()=>{ await p.evaluate(()=>{ const b=document.querySelector('#planilla [data-plg="ficha"]'); b.scrollIntoView({block:'center'}); }); await p.click('#planilla [data-plg="ficha"]'); await p.waitForTimeout(1200); };
 await open();
 const f=await p.evaluate(()=>{ const o=document.querySelector('.ico-ov'); const a=o.querySelector('#pfA'); const lab=a&&a.closest('.pl-sf'); const fi=o.querySelector('#pfIPS'), fc=o.querySelector('#pfCH'); return {lab:lab?lab.innerText:'', fi:fi?fi.value:null, fc:fc?fc.value:null, opts:fc?[...fc.options].map(x=>x.textContent).join(' | '):'', l11:(o.querySelector('#pfCHl')||{}).textContent }; });
 ok(/⑨/.test(f.lab)&&/reglas de pago/i.test(f.lab),'el tilde ⑨ tiene su texto: '+f.lab.replace(/\s+/g,' ').slice(0,90));
 ok(f.fi==='con'&&/Factura legal \(propia\)/.test(f.opts)&&/de tercero/.test(f.opts)&&/Sin factura/.test(f.opts),'⑩ trae «Con IPS» y ⑪ ofrece factura legal / tercero / sin factura · '+f.opts); ok(await p.evaluate(()=>document.querySelector('.ico-ov #pfCH').closest('.pl-sf').style.display==='none'),'con IPS, ⑪ «Cobra con» no aparece');
 await p.evaluate(()=>{ const s=document.querySelector('.ico-ov #pfCH'); s.scrollIntoView({block:'center'}); }); await p.waitForTimeout(300); await p.screenshot({path:'/tmp/claude-0/ficha.png'});
 const save=async(i,v)=>{ await p.selectOption('.ico-ov #pfIPS',i); if(i==='sin') await p.selectOption('.ico-ov #pfCH',v); await p.click('.ico-ov [data-pfsave]'); await p.waitForTimeout(800); if(await p.$('.ask-ov [data-ak=yes]')){ await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(800);} await p.waitForTimeout(600); return p.evaluate(()=>{ const P=window.__pla.st(),E=P.emps.find(e=>e.id===P.cur.emp); const R=window.__pla.calc(E,'2026-11',P.cfg); const X=window.__pla.recData?null:null; return {mod:E.mod, ch:E.baseCh, ot:E.otCh, ips:!!R.porIps, ipsBase:R.ipsBase}; }); };
 let r=await save('sin','ter'); ok(r.mod==='factura'&&r.ch==='ter'&&!r.ips,'factura de tercero: se guarda y no descuenta IPS '+JSON.stringify(r));
 if(await p.$('.ico-ov')===null) await open(); r=await save('sin','sin'); ok(r.mod==='factura'&&r.ch==='efe'&&!r.ips,'sin factura: se guarda '+JSON.stringify(r));
 if(await p.$('.ico-ov')===null) await open(); r=await save('sin','fac'); ok(r.mod==='factura'&&r.ch==='fac','factura legal propia '+JSON.stringify(r));
 if(await p.$('.ico-ov')===null) await open(); r=await save('con','fac'); ok(r.mod==='ips'&&r.ips,'tenía factura legal y pasa a IPS: queda «Con IPS» '+JSON.stringify(r));
 ok(!errs.length,'sin errores '+errs.slice(0,2).join(' | '));
 console.log(fail?'fallas '+fail:'OK t710'); await b.close(); process.exit(fail?1:0); })();
