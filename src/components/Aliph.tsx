import { useEffect, useRef, useState } from 'react';
import { ALIPH, STATS, SOURCES } from '../data/site';
import { prefersReducedMotion } from '../lib/sound';

const ICONS: Record<string, JSX.Element> = {
  flame: <path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5" />,
  flag: <path d="M6 21V4m0 0h10l-2 4 2 4H6" />,
  shield: <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z" />,
  mountain: <path d="M3 19l6-10 4 6 2-3 6 7H3z" />,
  leaf: <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14zm0 0l8-8" />,
};

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" className="aliph__icon" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

const fmt = (n: number) => n.toLocaleString('en-US');

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(prefersReducedMotion() ? value : 0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = ref.current!;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1600;
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref} aria-hidden="true">{fmt(shown)}</span>;
}

export default function Aliph() {
  const [hover, setHover] = useState<number | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (!card.current || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    card.current.style.transform = `translate(${e.clientX - r.left + 24}px, ${e.clientY - r.top - 90}px)`;
  };

  return (
    <section className="dark aliph" id="aliph" aria-labelledby="aliph-title">
      <div className="container">
        <p className="eyebrow">Values · ALIPH</p>
        <h2 id="aliph-title" className="h2">Five letters, <em className="accent">one character.</em></h2>

        <div className="stats" role="list" aria-label="TCF in numbers">
          {STATS.map((s) => (
            <div className="stat" role="listitem" key={s.label}>
              <span className="stat__num">
                <Counter value={s.value} />
                <span className="sr-only">{fmt(s.value)}</span>
              </span>
              <span className="stat__label">{s.label} <a className="src" href={SOURCES[s.src].url} target="_blank" rel="noopener noreferrer" aria-label={`Source: ${SOURCES[s.src].label}`}>source</a></span>
            </div>
          ))}
        </div>

        <p className="note-pill tiny">ALIPH as shared by Rayyan Ahmed, a TCF alumnus — we couldn’t find it on a public TCF page, so treat it as an alumnus’s memory, not an official statement.</p>

        <div className="aliph__wrap" ref={listRef} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
        <ul className="aliph__list">
          {ALIPH.map((v, i) => (
            <li
              key={v.name}
              className={`aliph__row ${hover === i ? 'is-hover' : ''}`}
              onPointerEnter={(e) => { setHover(i); onMove(e); }}
              tabIndex={0}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              <span className="aliph__thumb"><Icon name={v.icon} /></span>
              <span className="aliph__text">
                <strong>{v.name}</strong>
                <span>{v.note}</span>
              </span>
              <span className="aliph__letter" aria-hidden="true">{v.letter}</span>
            </li>
          ))}
        </ul>
          <div className={`aliph__card ${hover !== null ? 'is-visible' : ''}`} ref={card} aria-hidden="true">
            {hover !== null && (
              <>
                <span className="aliph__card-letter">{ALIPH[hover].letter}</span>
                <Icon name={ALIPH[hover].icon} />
                <strong>{ALIPH[hover].name}</strong>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
