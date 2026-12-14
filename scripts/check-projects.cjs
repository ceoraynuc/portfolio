// Usage: npx serve out -l 4321 &  node scripts/check-projects.cjs
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:4321';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const report = {};
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1, hasTouch: name === 'phone', isMobile: name === 'phone' });
    const p = await ctx.newPage();
    const errors = [];
    p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    p.on('pageerror', (e) => errors.push(String(e)));
    const r = { };
    for (const id of ['work', 'gallery', 'games']) {
      await p.goto(`${BASE}/?s=${id}#${id}`, { waitUntil: 'networkidle' });
      await p.waitForTimeout(2500);
      await p.screenshot({ path: `media/projects/${name}-${id}.png` });
    }
    // walk the work cards
    await p.goto(`${BASE}/?s=w2#work`, { waitUntil: 'networkidle' });
    await p.waitForTimeout(2000);
    for (let i = 0; i < 12; i++) { await p.mouse.wheel(0, 260); await p.waitForTimeout(450); if (i === 2 || i === 6) await p.screenshot({ path: `media/projects/${name}-work-${i}.png` }); }
    r.workItems = await p.$$eval('.work__item', (e) => e.length);
    r.games = await p.$$eval('.game', (e) => e.map((g) => g.querySelector('h3').textContent));
    r.apkLinks = await p.$$eval('.game__apk', (e) => e.map((a) => a.href));
    r.moreLinks = await p.$$eval('.more a', (e) => e.length);
    // games grid fits on screen after its scroll stop
    await p.goto(`${BASE}/?s=g2#games`, { waitUntil: 'networkidle' });
    await p.waitForTimeout(2000);
    await p.mouse.wheel(0, 300); await p.waitForTimeout(1500);
    await p.screenshot({ path: `media/projects/${name}-games-end.png` });
    r.lastGameBottom = await p.$eval('.game:last-child', (g) => Math.round(g.getBoundingClientRect().bottom));
    r.vh = vp.height;
    r.overflowX = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    r.errors = errors;
    report[name] = r;
    await ctx.close();
  }
  console.log(JSON.stringify(report, null, 1));
  await b.close();
})();
