// v1634: en «YA PROCESADOS», el funcionario ya PAGADO se ve amarillo con 💵
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:900}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11'; P.emps=[]; for(let i=1;i<=3;i++) P.emps.push({id:'e'+i,cod:'F00'+i,n:'FUNC'+i,sal:3044000,suc:'KM7',mod:'ips',solo:true,opt:{},days:{},con:{},proc:{[mon]:{t:1,by:'x'}}}); P.cur.emp='e1'; P.cur.mon=mon; const R=window.__pla.calc(P.emps[0],mon,P.cfg); P.emps[0].pay={[mon]:{}}; Object.keys(R.cols||{}).forEach(k=>{ if(R.cols[k].n>0.5) P.emps[0].pay[mon][k]={pg:true,fpg:'2026-12-05'}; }); window.__pla.open(); await new Promise(r=>setTimeout(r,1500)); });
 const r=await p.evaluate(()=>{ const a=[...document.querySelectorAll('#planilla .plk-chok')].map(x=>[x.textContent.trim(),x.classList.contains('plk-chpg')]); return {a, leg:/ya pagado/.test(document.querySelector('#planilla .plk-bar').textContent)}; });
 console.log(JSON.stringify(r.a)); chk(r.a.length===3,'3 procesados '+JSON.stringify(r.a)); chk(r.a.filter(x=>x[1]).length===1&&/💵 F001/.test(r.a.find(x=>x[1])[0]),'solo F001 amarillo pagado'); chk(r.leg,'leyenda');
 console.log(ok?'✅ todo bien':'❌ falló'); await b.close(); })();
