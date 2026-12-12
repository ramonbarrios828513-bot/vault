// v1665: aparato vaciado — svHas/svMissing detectan registros «conocidos» que no están, para bajar todo de nuevo
const setup=require('./rvlib.js');
(async()=>{ const {b,p}=await setup({vp:{width:1366,height:768}}); let ok=true; const chk=(c,m)=>{ if(!c){ok=false;console.log('❌',m);} };
 const r=await p.evaluate(()=>{ const M=window.__memcGet(); M.zz={lst:[{id:'a1',x:1}],cfg:{k:5}}; const S=window.__sv.st(); const K0=S.known; S.known={
   p1:{t:1,s:'{}',m:{p:['zz','lst'],k:'L',id:'a1'}}, p2:{t:1,s:'{}',m:{p:['zz','cfg','k']}} }; const a=window.__svMissing();
   S.known.p3={t:1,s:'{}',m:{p:['zz','lst'],k:'L',id:'b2'}}; S.known.p4={t:1,s:'{}',m:{p:['zz','cfg','nada']}}; S.known.p5={t:1,s:null,m:{p:['zz','borrado']}}; const b=window.__svMissing();
   delete M.zz; const c=window.__svMissing(); S.known=K0; return [a,b,c]; });
 chk(r[0]===0,'presentes = 0 faltan '+r); chk(r[1]===2,'faltan 2 '+r); chk(r[2]===4,'módulo vacío: faltan 4 '+r);
 console.log(ok?'✅ t819 ok':'❌ t819'); await b.close(); process.exit(ok?0:1); })();
