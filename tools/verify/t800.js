// v1635: en la «Lista de todos», botón «💵 Pagado» por fila (pide 2 confirmaciones) y la fila pagada queda toda amarilla; «↩️ quitar» lo deshace
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const yes=async()=>{ await p.waitForSelector('.ask-ov [data-ak=yes]'); await p.click('.ask-ov [data-ak=yes]'); await p.waitForTimeout(250); };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=2;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:1}}}); P.cur.emp='e1'; P.cur.mon=mon; P.cur.lst=true; P.cfg.ctlPago={[mon]:{KM7:Object.fromEntries(['inv','caja','adel','cred','merma','canje','tarde','proc','gest','csr','cest','crec','fact'].map(k=>[k,{st:'na'}]))}}; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); });
 const lb=await p.$('#planilla .pl-lst [data-pgm="1"][data-id="e1"]'); chk(!!lb,'botón en la lista'); if(!lb){ const t=await p.evaluate(()=>!!document.querySelector('#planilla .pl-lst')); console.log('lista visible',t); }
 if(lb){ await lb.click(); await yes(); await yes(); await p.waitForTimeout(800);
  const r=await p.evaluate(()=>({y:document.querySelector('#planilla .pl-lst tr[data-plid="e1"]').classList.contains('pl-rowpg'), n:document.querySelector('#planilla .pl-lst tr[data-plid="e2"]').classList.contains('pl-rowpg'), bg:getComputedStyle(document.querySelector('#planilla .pl-lst tr[data-plid="e1"] td')).backgroundColor, pay:JSON.stringify(window.__pla.st().emps[0].pay), panel:!!document.querySelector('.pl-pgt')}));
  console.log(JSON.stringify(r)); chk(r.y&&!r.n,'fila e1 amarilla, e2 no'); chk(r.bg==='rgb(250, 204, 21)','fondo amarillo'); chk(/pg":true/.test(r.pay),'guardado pagado'); chk(!r.panel,'no abrió Pagos');
  await p.click('#planilla .pl-lst [data-pgm="0"][data-id="e1"]'); await yes(); await yes(); await p.waitForTimeout(800);
  chk(!(await p.evaluate(()=>document.querySelector('#planilla .pl-lst tr[data-plid="e1"]').classList.contains('pl-rowpg'))),'quitar vuelve normal'); }
 await p.screenshot({path:'/tmp/claude-0/-home-claude/35b1ce44-d35c-5596-924f-bd3f45a2f74d/scratchpad/lst.png'});
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
