const setup=require('./rvlib.js');
(async()=>{ const {b,p,errs}=await setup({vp:{width:1366,height:768},pla:1});
 try{
 await p.evaluate(()=>{ localStorage.setItem('pl-steps','1'); const P=window.__pla.st(); const E=P.emps[5]; E.solo=1; P.cur.emp=E.id; P.cur.mon='2026-11'; E.days=E.days||{}; E.days['2026-11']={1:{trab:1,e:'07:38',s:'22:00'}}; window.__pla.open(); }); await p.waitForTimeout(2200);
 await p.evaluate(()=>document.getElementById('plGoTb')&&document.getElementById('plGoTb').click()); await p.waitForTimeout(1200);
 await p.focus('#planilla .pl-tb > .pl-r[data-d="1"] input[data-k="s"]'); await p.keyboard.press('Enter'); await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>{ const a=document.activeElement, row=document.querySelector('#planilla .pl-tb > .pl-r[data-d="2"]'); const ins=[...row.querySelectorAll('input')].map(i=>i.dataset.k+':'+(i.offsetParent?'vis':'OCULTO')+(i.disabled?'/dis':'')); return {act:(a.dataset&&a.dataset.k)+'@'+((a.closest&&a.closest('.pl-r'))||{dataset:{}}).dataset.d, cls:row.className, ins:ins.join(' '), plcls:document.getElementById('planilla').className}; });
 console.log('R',JSON.stringify(r)); await p.screenshot({path:'/tmp/claude-0/q4.png'}); }catch(e){ console.log('ERR',e.message.slice(0,300)); }
 await b.close(); })();
