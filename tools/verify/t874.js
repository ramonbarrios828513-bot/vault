const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:' + (process.env.PORT || 8099) + '/work.html'); await p.waitForTimeout(3000);
  const r = await p.evaluate(() => { const s = document.documentElement.outerHTML; return s.indexOf("'Copias automáticas en la central', 'copias copia central") >= 0; });
  console.log(r && !errs.length ? 'todo bien' : 'FALLA ' + r + ' ' + errs.join('|')); await b.close(); })();
