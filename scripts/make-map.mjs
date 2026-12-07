// Generates src/lib/map.json: a stylized map from West Africa to Pakistan (world-atlas 50m, Natural Earth).
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';
import { geoEquirectangular, geoPath, geoGraticule } from 'd3-geo';
const load = (r) => { const t = JSON.parse(readFileSync(`node_modules/world-atlas/countries-${r}.json`, 'utf8')); return feature(t, t.objects.countries); };
const countries = load('110m');
const detail = load('50m');
const W = 1000, H = 640;
const proj = geoEquirectangular().fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: [[-6, 2], [82, 42]] }).clipExtent([[-10, -10], [W + 10, H + 10]]);
const path = geoPath(proj).digits(0);
const keep = (f) => { const [[x0, y0], [x1, y1]] = path.bounds(f); return x1 > -50 && x0 < W + 50 && y1 > -50 && y0 < H + 50; };
const hi = { 586: 'pk', 566: 'ng' };
const land = [], high = {};
for (const f of countries.features) {
  if (!keep(f)) continue;
  const d = path(f); if (!d) continue;
  if (!hi[+f.id]) land.push(d);
}
for (const f of detail.features) if (hi[+f.id]) high[hi[+f.id]] = path(f);
const grat = path(geoGraticule().step([10, 10])());
const pt = (lon, lat) => proj([lon, lat]).map((v) => +v.toFixed(1));
writeFileSync('src/lib/map.json', JSON.stringify({ W, H, land: land.join(''), high, grat,
  pins: { karachi: pt(67.01, 24.86), orangi: pt(66.99, 24.95), nigeria: pt(8.0, 9.4) } }));
console.log('ok', land.length, JSON.stringify({ k: pt(67.01, 24.86), n: pt(8, 9.4) }));
