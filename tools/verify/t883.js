// v1751 · 👤 ¿Quién la usa? en cada chequera + la chequera elegida queda recordada en el aparato
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:900}});
 await p.evaluate(()=>{ window.__dblOK=false; window.__tes.ui.tab='chqra'; window.__tes.open(); }); await p.waitForTimeout(1200);
 const add = async (i,f,r)=>{ await p.fill('#tesKC','Basa-G'); await p.fill('#tesKI',i); await p.fill('#tesKF',f); await p.fill('#tesKR',r); await p.click('#tesoreria [data-tes="kAdd"]'); await p.waitForTimeout(300); await p.click('.dbl-ov [data-dbl="si"]'); await p.waitForTimeout(200); await p.click('.dbl-ov [data-dbl="si"]'); await p.waitForTimeout(700); await p.keyboard.press('Escape'); await p.evaluate(()=>{ document.querySelectorAll('div').forEach(d=>{ if (/Chequera agregada/.test(d.innerText||'') && getComputedStyle(d).position==='fixed') d.remove(); }); }); };
 await add('15651121','15651170','Ramón'); await add('15651171','15651220','Gisele');
 ok(await p.evaluate(()=>{ const t=document.getElementById('tesoreria').innerText; return t.indexOf('👤 Ramón')>=0 && t.indexOf('👤 Gisele')>=0; }),'en la lista se ve de quién es cada una');
 await p.evaluate(()=>{ const b=document.createElement('button'); b.dataset.tes='tab'; b.dataset.v='carga'; document.getElementById('tesoreria').appendChild(b); b.click(); }); await p.waitForTimeout(700);
 await p.evaluate(()=>{ const c=document.getElementById('tesNC'); c.value='Basa-G'; c.dispatchEvent(new Event('change',{bubbles:true})); }); await p.waitForTimeout(400);
 const gid = await p.evaluate(()=>window.__tes.st().chqras.find(r=>r.resp==='Gisele').id);
 await p.selectOption('#tesKSel', gid); await p.waitForTimeout(300);
 ok(await p.evaluate(()=>document.getElementById('tesNN').value)==='15651171','elige la de Gisele → 15651171');
 ok(await p.evaluate(()=>/Gisele/.test([...document.getElementById('tesKSel').options].map(o=>o.text).join('|'))),'el selector muestra 👤 de cada chequera');
 ok(await p.evaluate(g=>JSON.parse(localStorage.getItem('tes-ksel')||'{}')['basa-g']===g || Object.values(JSON.parse(localStorage.getItem('tes-ksel')||'{}')).includes(g), gid),'queda recordada en este aparato');
 ok(!errs.length,'sin errores '+errs.join('|'));
 console.log(fail?'❌ t883':'✅ t883'); await b.close(); process.exit(fail?1:0); })();
