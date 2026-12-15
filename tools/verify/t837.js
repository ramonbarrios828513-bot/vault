// v1687 · 🛟 fichas guardadas en el almacén grande de ESTE aparato que la caja no ve (otra sesión / se perdió la marca) → aviso «🛟 Encontré N fichas» → se traen (solo agrega, doble confirmación) · 🎨 Salón y Presupuestos centrados con relieve
const setup=require('./rvlib.js');
(async()=>{ let fail=0; for (const vp of [{width:1366,height:900},{width:390,height:844}]) { const {b,p,errs}=await setup({vp}); const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+vp.width+' '+m); if(!c) fail++; };
 await p.evaluate(async()=>{ const d={arts:{},pres:{},stk:{},artH:{},lotes:{}}; for(let i=0;i<60;i++){ const id='old'+i; d.arts[id]={id,cod:String(500+i),n:'KITADOL VIEJO '+i,pvp:5000,costo:2000,u:1,grp:'General',bar:['77700000'+String(100+i)]}; d.pres[id]=[{id:'caja',t:'caja',n:'Caja',bar:'77700000'+String(100+i),pvp:5000,q:1}]; d.stk[id]=7; } await window.__kv.put('vt-caja1-cat', d); localStorage.removeItem('vt-caja1-cat');
  window.open=()=>null; window.__vt.open(); const V=window.__vt.st(); V.arts=V.arts||{}; V.arts.mine1={id:'mine1',n:'MI FICHA ACTUAL',pvp:9000,u:1,grp:'General',bar:['7770000000999']}; V.arts.old3={id:'old3',n:'KITADOL EDITADO A MANO',pvp:6000,u:1,grp:'General',bar:['77700000103']}; window.__vt.save(); window.__vtRcv.check(); window.__vt.open(); });
 await p.waitForTimeout(1200); await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov,.vt-aut,.ss-ov').forEach(o=>o.remove()));
 const bn=await p.evaluate(()=>(document.querySelector('#ventas .vt-rcv')||{}).innerText||''); ok(/Encontré 59 fichas/.test(bn),'aviso «🛟 Encontré 59 fichas…» (las que faltan): '+bn.replace(/\s+/g,' ').slice(0,60));
 await p.evaluate(()=>document.querySelector('#ventas [data-vrcv="go"]').click()); await p.waitForTimeout(400);
 for(let k=0;k<2;k++){ await p.evaluate(()=>{ const y=[...document.querySelectorAll('.ask-ov button')].find(b=>/^(Sí|Si|Aceptar|OK)/i.test(b.textContent.trim())||b.dataset.ak==='yes'); y&&y.click(); }); await p.waitForTimeout(500); }
 await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{ const V=window.__vt.st(); return {n:Object.keys(V.arts).filter(k=>/^old/.test(k)).length, mine:!!V.arts.mine1, ed:V.arts.old3&&V.arts.old3.n, stk:V.stk.old7, flag:!!localStorage.getItem('vt-caja1-cat')}; });
 ok(r.n===60 && r.mine,'volvieron las fichas y la propia sigue: '+JSON.stringify(r));
 ok(r.ed==='KITADOL EDITADO A MANO','no pisó la ficha que ya tenía (editada a mano)');
 ok(r.stk===7,'trajo también el stock de esas fichas');
 ok(!await p.$('#ventas .vt-rcv'),'el aviso desaparece');
 await p.evaluate(()=>document.querySelectorAll('.ico-ov,.ask-ov').forEach(o=>o.remove()));
 await p.fill('#vtQ','kitadol viejo 5'); await p.waitForTimeout(500); ok(/KITADOL VIEJO 5/.test(await p.evaluate(()=>document.getElementById('vtRes').innerText)),'se pueden buscar y vender');
 const g=await p.evaluate(()=>{ const rows=[...document.querySelectorAll('#ventas .vt-tabs')]; return rows.map(r=>{ const w=r.querySelector('.vt-tw'), bs=[...r.querySelectorAll('.vt-tw>.vt-t')]; return {w:!!w, n:bs.length, h:bs[0]&&Math.round(bs[0].getBoundingClientRect().height)}; }); });
 ok(g.length===2 && g.every(x=>x.w && x.n>=5 && x.h>=50),'Salón y Presupuestos con botones grandes en relieve: '+JSON.stringify(g));
 await p.evaluate(()=>{ const t=[...document.querySelectorAll('#ventas .vt-tw>.vt-t')][2]; t.click(); }); await p.waitForTimeout(400);
 ok(await p.evaluate(()=>{ const V=window.__vt.st(); return V.tabs.findIndex(x=>x.id===V.cur)===2; }),'tocar «Venta 3» sigue funcionando');
 ok(!errs.length,'sin errores '+errs.join('|'));
 await p.screenshot({path:'/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/tabs'+vp.width+'.png'});
 await b.close(); } console.log(fail?'❌ t837':'✅ t837'); })();
