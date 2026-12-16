const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 900, height: 500 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:' + (process.env.PORT || 8099) + '/work.html'); await p.waitForTimeout(3000);
  await p.evaluate(() => window.__cbk.open()); await p.waitForTimeout(1500);
  await p.evaluate(() => { const bx = document.querySelector('#cbkOv .ico-box'); bx.innerHTML += '<div style="height:900px"></div>'; bx.scrollTop = 120; });
  await p.click('#cbkOv [data-cbm="hora"]'); await p.waitForTimeout(300);
  const r = await p.evaluate(() => ({ sel: localStorage.getItem('cbk-modo'), txt: document.querySelector('#cbkOv').textContent.indexOf('Listo') >= 0 }));
  console.log(r.sel === 'hora' && r.txt && !errs.length ? 'todo bien' : 'FALLA ' + JSON.stringify(r) + errs.join('|')); await b.close(); })();
