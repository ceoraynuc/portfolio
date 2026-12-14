import sharp from 'sharp';
const svg = await import('node:fs').then((f) => f.readFileSync('public/favicon.svg'));
for (const [n, s] of [['favicon-16x16.png', 16], ['favicon-32x32.png', 32], ['apple-touch-icon.png', 180], ['android-chrome-192x192.png', 192], ["android-chrome-512x512.png", 512]]) {
  await sharp(svg, { density: 600 }).resize(s, s).png().toFile(n.startsWith('/') ? n : 'public/' + n);
}
console.log('ok');
