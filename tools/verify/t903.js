// v1773 · 📤 Pasar funcionarios al Sistema Grupo Nissi lleva TODA la ficha: turno, horario de cada día, domingo, feriado y forma de cobro
const setup=require('./rvlib.js'); let fail=0; const ok=(c,m)=>{ console.log((c?'✔':'✘ FALLA')+' '+m); if(!c) fail++; };
(async()=>{ for (const W of [1366,360]) { const {b,p,errs}=await setup({vp:{width:W,height:W>500?900:740}});
 await p.evaluate(async()=>{ const P=window.__pla.st(), mon='2026-11', sch=[]; for(let i=0;i<7;i++) sch.push({e:'06:30',s:'15:30',off:i===0}); P.emps=[]; P.emps.push({id:'e1',cod:'F001',n:'ANA',sal:3044000,suc:'KM7',cargo:'VENDEDORA',ing:'2020-03-10',mod:'ips',turnoX:'MAÑANA-TARDE',sch:sch,valDom:200000,valFer:150000,opt:{},days:{},con:{}}); P.emps.push({id:'e2',cod:'F019',n:'EXTERNA',sal:2000000,suc:'ADMIN',mod:'externo',opt:{},days:{},con:{}}); P.cur.emp='e1'; P.cur.mon=mon; window.__pla.open(); await new Promise(r=>setTimeout(r,1500));
   window.__dl=null; const oc=URL.createObjectURL; URL.createObjectURL=function(bl){ bl.text().then(t=>{window.__dl=t;}); return oc.call(URL,bl); }; HTMLAnchorElement.prototype.click=function(){ window.__dlName=this.download; }; });
 await p.click('#planilla [data-plh="gnx"]'); await p.waitForTimeout(600); let J=null; try{J=JSON.parse(await p.evaluate(()=>window.__dl));}catch(e){}
 const a=J&&J.emps[0], x=J&&J.emps[1];
 ok(J&&J.v===2&&a.turN==='MAÑANA-TARDE'&&a.sch&&a.sch[1].e==='06:30'&&a.sch[1].s==='15:30'&&a.sch[0].off===true, W+' lleva el turno y el horario de cada día');
 ok(a&&a.valDom===200000&&a.valFer===150000&&a.cobro==='ips'&&a.suc==='KM7'&&a.cargo==='VENDEDORA'&&a.ing==='2020-03-10', W+' lleva domingo, feriado, forma de cobro, sucursal, cargo e ingreso');
 ok(x&&x.cobro==='externo'&&x.sinHor===1, W+' el externo sale como externo y sin horario');
 ok(!errs.length, W+' sin errores '+errs.join(' | ')); await b.close(); }
 process.exit(fail?1:0); })();
