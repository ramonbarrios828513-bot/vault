// v1625: al marcar recibos uno por uno la lista no vuelve arriba y suma bien
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true, last=null;
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=18;i++){ P.emps.push({id:'e'+i,cod:'F0'+i,n:'FUNC '+i,sal:3044000,suc:'KM7',mod:'ips',opt:{},days:{}, con:{},proc:{[mon]:{t:1}}}); } P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); });
 await p.click('[data-plk3="prrec"]'); await p.waitForTimeout(400);
 await p.evaluate(()=>{ const sc=[...document.querySelectorAll('.ico-ov')].pop().querySelector('.pp-lst'); sc.scrollTop=300; }); for (const id of ['e14','e15','e17']) { await p.click('[data-ppid="'+id+'"]'); await p.waitForTimeout(250); const st=await p.evaluate(()=>{ const box=[...document.querySelectorAll('.ico-ov')].pop(); const sc=box.querySelector('.pp-lst'); return {n:[...box.querySelectorAll('[data-ppid]:checked')].map(x=>x.dataset.ppid).join(','), go:box.querySelector('[data-pp="go"]').textContent, top:sc&&sc.scrollTop}; }); last=st; if(st.top<200){ ok=false; console.log('❌ volvió arriba',id); } }
 if(!last||last.n!=='e1,e14,e15,e17'){ ok=false; console.log('❌ selección',JSON.stringify(last)); }
 console.log(ok?'✅ todo bien':'❌ falló');
 await b.close(); })();
