// Screenshots every section at desktop + phone; logs console errors. Usage: node scripts/shoot.cjs [scale]
const { chromium } = require('playwright');
const URL = 'http://localhost:4173/tcf-web/';
const scale = Number(process.argv[2] || 1);
const out = process.argv[3] || 'media/screens';
(async () => {
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const errors = [];
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: scale, isMobile: name === 'phone', hasTouch: name === 'phone' });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${name}] ${m.type()}: ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`[${name}] pageerror: ${e.message}`));
    await page.goto(URL, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2500);
    // stir the book
    const book = await page.$('.book__canvas');
    const b = await book.boundingBox();
    for (let i = 0; i < 20; i++) await page.mouse.move(b.x + b.width * (0.3 + i / 40), b.y + b.height * (0.45 + Math.sin(i / 3) * 0.1));
    await page.waitForTimeout(150);
    await page.screenshot({ path: `${out}/${name}-01b-hero-stirred.png` });
    await page.mouse.move(5, 300);
    await page.waitForTimeout(4500);
    await page.screenshot({ path: `${out}/${name}-01-hero.png` });
    const go = async (sel, extra = 0) => {
      await page.evaluate(([s, e]) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 64 + e); }, [sel, extra]);
      await page.waitForTimeout(2000);
    };
    // ring: go into pinned area, step 3
    await page.evaluate(() => { const el = document.querySelector('#five-cs'); window.scrollTo(0, el.offsetTop + window.innerHeight * 2.2 * 0.5); });
    await page.waitForTimeout(1300);
    await page.screenshot({ path: `${out}/${name}-02-5cs-ring.png` });
    await go('#aliph'); await page.screenshot({ path: `${out}/${name}-03-aliph-stats.png` });
    await go('.aliph__wrap', -200);
    if (name === 'desktop') { const r = await page.$('.aliph__row:nth-child(3)'); const bb = await r.boundingBox(); await page.mouse.move(bb.x + 200, bb.y + 30); await page.waitForTimeout(400); }
    await page.screenshot({ path: `${out}/${name}-04-aliph-list.png` });
    await go('#about'); await page.screenshot({ path: `${out}/${name}-05-story.png` });
    await go('.programs'); await page.screenshot({ path: `${out}/${name}-06-programs.png` });
    await go('#campuses');
    await page.click('.chip:has-text("Regional offices")');
    await page.waitForTimeout(300);
    await page.click('.place__btn:has-text("Lahore")');
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `${out}/${name}-07-map-lahore.png` });
    if (name === 'phone') { await go('.map', -80); await page.screenshot({ path: `${out}/${name}-07b-map.png` }); }
    await go('#stories'); await page.screenshot({ path: `${out}/${name}-08-stories.png` });
    await go('.fan', -100); await page.screenshot({ path: `${out}/${name}-09-story-cards.png` });
    await go('#involved'); await page.screenshot({ path: `${out}/${name}-10-involved.png` });
    await go('#donate');
    await page.click('.opt:has-text("Educate a Child")');
    await page.click('button:has-text("Next: amount")');
    await page.click('.seg button:has-text("Monthly")');
    await page.click('.amt:has-text("Rs 10,000")');
    await page.waitForTimeout(300);
    await go('.dflow', -20);
    await page.screenshot({ path: `${out}/${name}-11-donate-amount.png` });
    await page.click('.dflow__nav button:has-text("Review")');
    await page.waitForTimeout(400);
    await go('.dflow', -20);
    await page.screenshot({ path: `${out}/${name}-12-donate-review.png` });
    const href = await page.getAttribute('[data-testid=official-donate]', 'href');
    const target = await page.getAttribute('[data-testid=official-donate]', 'target');
    console.log(name, 'donate link:', href, target);
    await go('#contact'); await page.screenshot({ path: `${out}/${name}-13-contact.png` });
    await go('.cform', -40); await page.screenshot({ path: `${out}/${name}-14-contact-form.png` });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(1200);
    await page.screenshot({ path: `${out}/${name}-15-footer.png` });
    if (name === 'phone') {
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(600);
      await page.click('.burger'); await page.waitForTimeout(400);
      await page.screenshot({ path: `${out}/${name}-16-menu.png` });
      await page.click('.mobile-menu a:has-text("Stories")'); await page.waitForTimeout(1500);
      console.log('menu closed:', await page.isHidden('#mobile-menu'), 'y=', await page.evaluate(() => Math.round(window.scrollY)));
    }
    const ow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(name, 'horizontal overflow px:', ow);
    await ctx.close();
  }
  console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : 'none');
  await browser.close();
})();
