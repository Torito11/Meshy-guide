const { chromium } = require('playwright');
(async () => {
  const urls = process.argv.slice(2);
  const b = await chromium.launch();
  const seen = new Set();
  for (const url of urls) {
    const ctx = await b.newContext({ locale: 'es-CO', userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' });
    const p = await ctx.newPage();
    try {
      await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(3500);
      const items = await p.evaluate(() => [...document.querySelectorAll('a[href^="/job/"], a[href*="workana.com/job/"]')].map(a => {
        let el = a; for (let i = 0; i < 8 && el && !/Publicado:/.test(el.innerText || ''); i++) el = el.parentElement;
        const t = (el && el.innerText) || '';
        const g = re => (t.match(re) || [])[1] || '';
        return { url: a.href.split('?')[0], title: a.innerText.trim(), pub: g(/Publicado:\s*([^\n]+)/), props: g(/Propuestas:\s*(\d+)/), budget: (t.match(/(Menos de USD \d+|Más de USD [\d.]+|USD [\d.]+ - [\d.]+(?: \/ hora)?)/) || [])[1] || '', desc: (t.split('\n').find(l => l.length > 120) || '').slice(0, 260) };
      }));
      for (const it of items) if (it.title && !seen.has(it.url)) { seen.add(it.url); console.log(JSON.stringify(it)); }
    } catch (e) { console.log('ERR', url, e.message); }
    await ctx.close();
  }
  await b.close();
})();
