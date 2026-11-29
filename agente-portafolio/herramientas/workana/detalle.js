const { chromium } = require('playwright');
(async () => {
  const urls = require('fs').readFileSync(process.argv[2], 'utf8').trim().split('\n');
  const b = await chromium.launch();
  for (const url of urls) {
    const ctx = await b.newContext({ locale: 'es-CO', userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' });
    const p = await ctx.newPage();
    try {
      await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(3000);
      let t = await p.evaluate(() => (document.querySelector('main, #app, .project-details, body').innerText));
      const s = t.indexOf('Presupuesto'); const i = t.search(/Descripci[oó]n|Publicado/);
      t = t.slice(Math.max(0, Math.min(i < 0 ? 0 : i, s < 0 ? 1e9 : s) - 300)).replace(/\n{2,}/g, '\n');
      console.log('=====', url, '\n', t.slice(0, 1800));
    } catch (e) { console.log('ERR', url, e.message); }
    await ctx.close();
  }
  await b.close();
})();
