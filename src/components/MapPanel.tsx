'use client';

import { useSyncExternalStore } from 'react';
import map from '@/lib/map.json';
import { live, subscribe, setPlace } from '@/lib/store';
import { sfx } from '@/lib/sound';

type Place = { readonly id: string; readonly name: string; readonly note: string; readonly detail: string };
type MapData = { W: number; H: number; land: string; high: { pk: string; ng: string }; grat: string; pins: Record<string, [number, number]> };
const M = map as unknown as MapData;

// Zoom per place: [centre x, centre y, scale]
const views: Record<string, [number, number, number]> = {
  karachi: [M.pins.karachi[0], M.pins.karachi[1], 2.2],
  orangi: [M.pins.orangi[0], M.pins.orangi[1], 4.2],
  nigeria: [(M.pins.karachi[0] + M.pins.nigeria[0]) / 2, (M.pins.karachi[1] + M.pins.nigeria[1]) / 2, 1.05],
};

export default function MapPanel({ places }: { places: readonly Place[] }) {
  const idx = useSyncExternalStore(subscribe, () => live.place, () => 0);
  const cur = places[idx];
  const [cx, cy, s] = views[cur.id];
  const k = M.pins.karachi;
  const n = M.pins.nigeria;
  const o = M.pins.orangi;
  const route = `M ${k[0]} ${k[1]} Q ${(k[0] + n[0]) / 2} ${Math.min(k[1], n[1]) - 230} ${n[0]} ${n[1]}`;
  const local = `M ${k[0]} ${k[1]} q -6 -2 ${o[0] - k[0]} ${o[1] - k[1]}`;

  return (
    <div className="map">
      <div className="map__copy">
        <p className="eyebrow"><span className="dot" /> Places</p>
        <h2 id="map-h" className="h-l">From <em className="serif">Karachi.</em></h2>
        <ol className="map__list">
          {places.map((p, i) => (
            <li key={p.id}>
              <button type="button" className={`map__item ${i === idx ? 'is-on' : ''}`} aria-pressed={i === idx}
                onClick={() => { sfx.tick(); setPlace(i); }}>
                <span className="map__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="map__t"><b>{p.name}</b><small>{p.note}</small></span>
                <i className="map__r" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>
      <figure className="map__frame" aria-label={`Map showing ${cur.name}`}>
        <figcaption className="map__now">
          <small>Now showing</small>
          <b>{cur.name}</b>
          <span>{cur.detail}</span>
        </figcaption>
        <svg viewBox={`0 0 ${M.W} ${M.H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g className="map__cam" style={{ transform: `translate(${M.W / 2}px, ${M.H / 2}px) scale(${s}) translate(${-cx}px, ${-cy}px)` }}>
            <rect width={M.W} height={M.H} className="map__sea" />
            <path d={M.grat} className="map__grat" />
            <path d={M.land} className="map__land" />
            <path d={M.high.pk} className="map__hi" />
            <path d={M.high.ng} className="map__hi" />
            <path d={route} className={`map__route ${cur.id === 'nigeria' ? 'is-on' : ''}`} pathLength={1} />
            <path d={local} className={`map__route map__route--local ${cur.id === 'orangi' ? 'is-on' : ''}`} pathLength={1} />
            {places.map((p) => {
              const [x, y] = M.pins[p.id];
              const on = p.id === cur.id;
              return (
                <g key={p.id} className={`map__pin ${on ? 'is-on' : ''}`} transform={`translate(${x} ${y}) scale(${1 / s})`}>
                  <circle r="26" className="map__halo" />
                  <path d="M0 0 C -9 -12 -12 -18 -12 -24 A 12 12 0 1 1 12 -24 C 12 -18 9 -12 0 0Z" />
                  <circle cy="-24" r="4.5" fill="#fff" />
                  {on && <text x="18" y="-20">{p.name}</text>}
                </g>
              );
            })}
          </g>
        </svg>
        <span className="map__credit">Natural Earth</span>
      </figure>
    </div>
  );
}
