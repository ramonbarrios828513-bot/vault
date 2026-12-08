// v1588 · ficha: con ADMIN el título dice «Empresa» y la opción «EMPRESA NISSI»; con sucursal dice «Sucursal»; el dato sigue ADMIN
const setup=require('./rvlib.js'); let bad=0; const ok=(c,m)=>{ console.log((c?'✔ ':'✘ FALLA ')+m); if(!c) bad++; };
(async()=>{ const {b,p,errs}=await setup({vp:{width:1300,height:900}});
 await p.evaluate(()=>{ const P=window.__pla.st(); P.emps=[{id:'e1',cod:'F001',n:'Prueba Uno',nom:'Prueba Uno',sal:3044000,suc:'ADMIN',days:{},con:{}},{id:'e2',cod:'F002',n:'Prueba Dos',nom:'Prueba Dos',sal:3044000,suc:'KM 7',days:{},con:{}}]; P.cur=P.cur||{}; P.cur.emp='e1'; window.__pla.open(); });
 await p.waitForTimeout(1200); await p.evaluate(()=>{ const x=document.querySelector('[data-plg="ficha"]'); x&&x.click(); }); await p.waitForTimeout(900);
 const r=await p.evaluate(()=>{ const S=[...document.querySelectorAll('.pl-sf select')].find(s=>/Sucursal|Empresa/.test((s.closest('.pl-sf').querySelector('label,.ico-l')||{}).textContent||'')); if(!S) return null; const lab=()=>S.closest('.pl-sf').querySelector('label,.ico-l').textContent; const out={}; out.opts=[...S.options].map(o=>o.value+'='+o.textContent).join(' | ');
  const ia=[...S.options].findIndex(o=>/^admin/i.test(o.value)); const ik=[...S.options].findIndex(o=>o.value&&!/^admin/i.test(o.value));
  if(ia>=0){ S.selectedIndex=ia; S.dispatchEvent(new Event('change',{bubbles:true})); out.adLab=lab(); out.adOpt=S.options[ia].textContent; out.adVal=S.value; }
  if(ik>=0){ S.selectedIndex=ik; S.dispatchEvent(new Event('change',{bubbles:true})); out.sLab=lab(); }
  return out; });
 console.log(JSON.stringify(r));
 ok(r && /Empresa/.test(r.adLab) && !/Sucursal/.test(r.adLab),'con ADMIN dice Empresa');
 ok(r && r.adOpt==='EMPRESA NISSI' && /^admin/i.test(r.adVal),'la opción se ve EMPRESA NISSI y el dato sigue ADMIN');
 ok(r && /Sucursal/.test(r.sLab||''),'con otra sucursal vuelve a decir Sucursal');
 ok(!errs.filter(e=>!/ServiceWorker/.test(e)).length,'sin errores '+errs.join(' | ')); console.log(bad?'✘ con fallas':'✅ todo bien'); await b.close(); process.exit(bad?1:0); })();
