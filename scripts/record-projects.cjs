// Records media/projects/projects-walkthrough.mp4 (needs the site served on :4321 and ffmpeg).
const { chromium } = require('playwright');
const { execSync } = require('child_process');
const fs = require('fs');
(async () => {
  const dir = 'media/projects/raw';
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir, size: { width: 1440, height: 900 } } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:4321/?s=rec#process', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 240); await p.waitForTimeout(700); }
  await p.waitForTimeout(1000);
  await ctx.close(); await b.close();
  const f = fs.readdirSync(dir).find((x) => x.endsWith('.webm'));
  execSync(`ffmpeg -y -loglevel error -i ${dir}/${f} -vf "scale=1280:-2,format=yuv420p" -c:v libx264 -preset veryfast -crf 26 media/projects/projects-walkthrough.mp4`);
  fs.rmSync(dir, { recursive: true });
})();
