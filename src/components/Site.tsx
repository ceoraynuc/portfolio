'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import {
  person, hellos, skillsA, skillsB, chips, projects, moreWork, games, gamesPlanned, gamesRepo, steps, stack, journey, places, quotes, stats, nav,
} from '@/lib/data';
import { live, subscribe } from '@/lib/store';
import silhouette from '@/lib/silhouette.json';
import MapPanel from './MapPanel';
import GameLab from './GameLab';

const Orb = dynamic(() => import('./three/Orb'), { ssr: false });
const WorkCards = dynamic(() => import('./three/WorkCards'), { ssr: false });

// Deterministic pseudo-random so server HTML and client match.
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
const r = rng(7);
const confetti = Array.from({ length: 64 }, () => {
  const a = r() * Math.PI * 2;
  const d = 18 + r() * 34;
  return {
    x: 50 + Math.cos(a) * d * 1.1,
    y: 46 + Math.sin(a) * d,
    rot: (a * 180) / Math.PI + (r() - 0.5) * 30,
    c: ['var(--cobalt)', 'var(--ember)', 'var(--lemon)', 'var(--ink)'][Math.floor(r() * 4)],
    len: 10 + r() * 16,
  };
});
const chipPos = [
  [14, 20], [8, 36], [17, 51], [7, 66], [22, 78], [30, 12], [31, 33],
  [70, 12], [88, 22], [79, 37], [92, 51], [71, 57], [86, 68], [67, 79],
];
const shapes = [
  { k: 'tri', x: 12, y: 24, s: 70, c: 'var(--paper)' }, { k: 'sq', x: 84, y: 30, s: 56, c: 'var(--lemon)' },
  { k: 'tri', x: 78, y: 66, s: 110, c: 'var(--cobalt)' }, { k: 'dot', x: 46, y: 74, s: 64, c: 'var(--lemon)' },
  { k: 'dot', x: 56, y: 18, s: 16, c: 'var(--sky)' }, { k: 'sq', x: 22, y: 76, s: 34, c: 'var(--ink)' },
  { k: 'ring', x: 64, y: 44, s: 90, c: 'var(--paper)' }, { k: 'tri', x: 36, y: 12, s: 40, c: 'var(--lemon)' },
];

function useLive<T>(pick: () => T) {
  return useSyncExternalStore(subscribe, pick, pick);
}

/** Rayyan's "R" mark: a single-weight geometric R (stem, bowl, leg) with a dot. */
const R_STEM = 'M 30 20 V 80';
const R_BOWL = 'M 30 20 H 51 A 18 18 0 0 1 51 56 H 30';
const R_LEG = 'M 46 56 L 67 80';
function Mark({ className = '', label }: { className?: string; label?: string }) {
  return (
    <svg className={`mk ${className}`} viewBox="0 0 100 100" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <circle className="mk-disc" cx="50" cy="50" r="48" />
      <path className="mk-line" pathLength={1} d={R_STEM} />
      <path className="mk-line" pathLength={1} d={R_BOWL} />
      <path className="mk-line" pathLength={1} d={R_LEG} />
      <circle className="mk-dot" cx="77" cy="24" r="6" />
    </svg>
  );
}

const SIL = silhouette as { w: number; h: number; d: string };
/** Rayyan's full-length photo with its traced outline (line-draw → black silhouette → photo). */
function Person({ variant }: { variant: 'draw' | 'solid' }) {
  return (
    <div className={`person person--${variant}`}>
      <svg className="person__svg" viewBox={`0 0 ${SIL.w} ${SIL.h}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <path className="person__fill" d={SIL.d} />
        {variant === 'draw' && <path className="person__line" d={SIL.d} pathLength={1} />}
      </svg>
      {variant === 'draw' && (
        <img className="person__photo" src="/img/rayyan-full.webp" width={SIL.w} height={SIL.h} alt="Rayyan Ahmed" fetchPriority="high" />
      )}
    </div>
  );
}

function Em({ children }: { children: React.ReactNode }) {
  return <em className="serif">{children}</em>;
}

function Arrow() {
  return (
    <svg className="ico" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Monogram() {
  return (
    <svg className="mono" viewBox="0 0 300 300" role="img" aria-label="R mark">
      <circle className="mono__disc" cx="150" cy="150" r="138" />
      <path className="mono__ring" pathLength={1} d="M 60 214 A 105 105 0 1 1 232 96" />
      <path className="mono__ring mono__ring--2" pathLength={1} d="M 246 132 A 98 98 0 0 1 98 236" />
      <g transform="translate(60 60) scale(1.8)">
        <path className="mono__glyph" pathLength={1} d={R_STEM} />
        <path className="mono__glyph" pathLength={1} d={R_BOWL} />
        <path className="mono__glyph" pathLength={1} d={R_LEG} />
        <circle className="mono__dot" cx="77" cy="24" r="5" />
      </g>
    </svg>
  );
}

function Marquee({ words, tone }: { words: string[]; tone: 'ink' | 'cobalt' }) {
  const run = [...words, ...words, ...words];
  return (
    <div className={`marquee marquee--${tone}`} aria-hidden="true">
      <div className="marquee__track">
        {run.map((w, i) => (
          <span key={i}>
            {w} <b>✦</b>
          </span>
        ))}
      </div>
    </div>
  );
}

function Phone({ img, alt, cls }: { img: string; alt: string; cls: string }) {
  return (
    <figure className={`device device--phone ${cls}`}>
      <div className="device__screen">
        <img src={img} alt={alt} loading="lazy" decoding="async" />
      </div>
    </figure>
  );
}

export default function Site() {
  const scene = useLive(() => live.scene);
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [preview, setPreview] = useState<number | null>(null);
  const [orbKey, setOrbKey] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);
  const orbSeen = useRef(false);
  const [calmMode, setCalmMode] = useState(false);
  useEffect(() => setCalmMode(document.documentElement.classList.contains('calm')), []);
  // 3D loads lazily: the orb mounts only when its scene is close (or on the static, reduced-motion page).
  const orbNear = useLive(() => ['skills', 'apps', 'intro', 'process'].includes(live.scene));
  const orbReady = orbNear || orbSeen.current || calmMode;
  if (orbReady) orbSeen.current = true;
  const navApi = useRef<{ go: (id: string) => void } | null>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let alive = true;
    // Safety net: if React ever had to re-render the document (hydration recovery),
    // the class set by the boot script is gone. Restore it before the stage starts.
    const html = document.documentElement;
    if (!html.classList.contains('motion') && !html.classList.contains('calm')) {
      html.classList.add(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'calm' : 'motion');
    }
    import('./motion').then((m) => {
      if (!alive) return;
      const api = m.initMotion();
      navApi.current = api;
      cleanup = api.destroy;
    });
    return () => {
      alive = false;
      cleanup?.();
    };
  }, []);

  const movePreview = (x: number, y: number) => {
    const el = previewRef.current;
    if (!el) return;
    const px = Math.min(x + 24, window.innerWidth - 260);
    el.style.transform = `translate3d(${px}px, ${Math.max(70, y - 80)}px, 0) rotate(-4deg)`;
  };

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    if (navApi.current) navApi.current.go(id);
    else document.getElementById(id)?.scrollIntoView();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
    } catch {
      const t = document.createElement('textarea');
      t.value = person.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const navActive = (() => {
    const map: Record<string, string> = {
      work: 'work', gallery: 'work', lab: 'lab', games: 'games', stack: 'stack', about: 'about', journey: 'about', places: 'about', words: 'about', together: 'contact', contact: 'contact', footer: 'contact',
    };
    return map[scene] ?? '';
  })();
  const dark = ['hello', 'work', 'gallery', 'lab', 'games', 'stack', 'together', 'footer'].includes(scene);

  return (
    <>
      <a className="skip" href="#home" onClick={go('home')}>Skip to content</a>

      <header className={`bar ${dark ? 'bar--dark' : ''} ${menu ? 'bar--open' : ''}`}>
        <a className="bar__brand" href="#home" onClick={go('home')} aria-label="Rayyan Ahmed, home">
          <Mark className="bar__mark" />
          <span className="bar__name"><b>Rayyan</b> Ahmed</span>
        </a>
        <nav className="bar__nav" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} aria-current={navActive === n.id ? 'true' : undefined} className={navActive === n.id ? 'is-on' : ''}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="pill pill--solid bar__cta" href="#contact" onClick={go('contact')}>
          Hire me <Arrow />
        </a>
        <button type="button" className="bar__menu" aria-expanded={menu} aria-controls="mnav" onClick={() => setMenu(!menu)}>
          <span className="sr">Menu</span>
          <i /><i />
        </button>
        <nav id="mnav" className="bar__sheet" aria-label="Sections" hidden={!menu}>
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>
          ))}
        </nav>
      </header>


      <div className="spacer" aria-hidden="true" />

      <main id="main" className="stage">
        {/* 1 · Hello */}
        <section id="hello" className="scene s-hello" data-scene="hello" aria-label="Hello">
          <div className="hello__bg" aria-hidden="true"><img src="/img/rayyan-hello.webp" alt="" /></div>
          <div className="hello__bars" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => <i key={i} />)}
          </div>
          <p className="hello__words">
            {hellos.map((h, i) => (
              <span key={i} lang={h.lang} dir={'dir' in h ? h.dir : undefined} className="hello__w" aria-hidden={i > 0 ? 'true' : undefined}>
                {h.text}
              </span>
            ))}
          </p>
          <p className="hello__hint" aria-hidden="true"><span /> Scroll</p>
        </section>

        {/* 2 · Hero */}
        <section id="home" className="scene s-hero paper" data-scene="home" aria-label="Intro">
          <div className="hero__type">
            <p className="hero__iam">I am</p>
            <h1 className="hero__name">
              <span className="hero__l1">{person.first}</span>
              <span className="hero__l2">{person.last}</span>
            </h1>
          </div>
          <Person variant="draw" />
          <ul className="hero__roles" aria-label="Roles">
            {person.roles.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <p className="hero__where">{person.city}</p>
        </section>

        {/* 3 · Colour wipe */}
        <section className="scene s-wipe" data-scene="wipe" aria-hidden="true">
          <div className="wipe__panel" />
          <p className="wipe__word">Build<span>.</span></p>
          <div className="wipe__shapes">
            {shapes.map((s, i) => (
              <i key={i} className={`shape shape--${s.k}`} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, color: s.c } as React.CSSProperties} />
            ))}
          </div>
        </section>

        {/* 4 · Skills marquee → chips */}
        <section id="skills" className="scene s-skills paper" data-scene="skills" aria-labelledby="skills-h">
          <h2 id="skills-h" className="sr">Skills</h2>
          <Marquee words={skillsA} tone="ink" />
          <Marquee words={skillsB} tone="cobalt" />
          <svg className="confetti" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {confetti.map((c, i) => (
              <line key={i} x1={c.x} y1={c.y} x2={c.x + Math.cos((c.rot * Math.PI) / 180) * c.len * 0.1} y2={c.y + Math.sin((c.rot * Math.PI) / 180) * c.len * 0.1} stroke={c.c} />
            ))}
          </svg>
          <Person variant="solid" />
          <ul className="chips" aria-label="Skills">
            {chips.map((c, i) => (
              <li key={c.t} className={`chip chip--${c.c}`} style={{ left: `${chipPos[i][0]}%`, top: `${chipPos[i][1]}%` }}>{c.t}</li>
            ))}
          </ul>
          <div className="blob" aria-hidden="true" />
        </section>

        {/* 5 · Blue devices */}
        <section className="scene s-blue" data-scene="apps" aria-labelledby="apps-h">
          <svg className="waves" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 360 C 240 300 420 430 720 380 S 1200 300 1440 350 V900 H0Z" />
            <path d="M0 470 C 300 420 520 560 820 500 S 1260 430 1440 480 V900 H0Z" />
            <path d="M0 600 C 260 560 560 680 860 620 S 1280 560 1440 610 V900 H0Z" />
          </svg>
          <div className="devices">
            <figure className="device device--laptop dv-1">
              <div className="device__screen"><img src="/img/statanex.webp" alt="Statanex on a laptop" loading="lazy" decoding="async" /></div>
              <div className="device__base" />
            </figure>
            <Phone img="/img/raynuc-ai.webp" alt="Raynuc AI on a phone" cls="dv-2" />
            <Phone img="/img/uzmiya.webp" alt="UZMIYA on a phone" cls="dv-3" />
          </div>
          <h2 id="apps-h" className="blue__label">
            <span className="blue__name">Web, AI &amp; <Em>apps.</Em></span>
          </h2>
        </section>

        {/* 6 · Statement + interactive orb */}
        <section id="intro" className="scene s-intro paper" data-scene="intro" aria-labelledby="intro-h">
          <div className="intro__copy">
            <p className="eyebrow"><span className="dot" /> Karachi · Founder of Raynuc</p>
            <h2 id="intro-h" className="h-xl">Code that <br />feels <Em>alive.</Em></h2>
            <div className="row">
              <a className="pill pill--solid" href="#work" onClick={go('work')}>See work <Arrow /></a>
              <a className="pill pill--line" href={person.cv} download>Download CV</a>
            </div>
          </div>
          <div className="intro__orb">
            <div className="orb" data-orb>
              {orbReady && <Orb key={orbKey} pour={orbKey > 0} />}
            </div>
            <div className="orb__ui">
              <span>Move to stir</span>
              <button type="button" className="pill pill--line pill--sm" onClick={() => { setOrbKey((k) => k + 1); }}>Reset</button>
            </div>
          </div>
        </section>

        {/* 7 · Process ring */}
        <section id="process" className="scene s-ring paper" data-scene="process" aria-labelledby="ring-h">
          <div className="ring__copy">
            <p className="eyebrow"><span className="dot" /> Process</p>
            <h2 id="ring-h" className="h-xl">How I <Em>build.</Em></h2>
            <div className="ring__words" aria-hidden="true">
              {steps.map((s) => <span key={s.n} className="ring__word">{s.word}</span>)}
            </div>
          </div>
          <div className="ring">
            <svg className="ring__svg" viewBox="0 0 400 400" aria-hidden="true">
              <circle className="ring__track" cx="200" cy="200" r="170" pathLength={1} />
              <circle className="ring__prog" cx="200" cy="200" r="170" pathLength={1} />
            </svg>
            <i className="ring__dot" aria-hidden="true" />
            <div className="ring__core" aria-hidden="true">
              {steps.map((s) => <span key={s.n} className="ring__num">{s.n}</span>)}
            </div>
            <ol className="ring__steps">
              {steps.map((s, i) => (
                <li key={s.n} className={`ring__step rs-${i}`}>{s.label}</li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8 · Selected work */}
        <section id="work" className="scene s-work" data-scene="work" aria-labelledby="work-h">
          <div className="work__space" aria-hidden="true">
            <WorkCards />
          </div>
          <header className="work__head">
            <p className="eyebrow eyebrow--lemon">Selected work</p>
            <h2 id="work-h" className="h-l">Built, shipped, <Em>live.</Em></h2>
          </header>
          <ol className="work__dots" aria-hidden="true">
            {projects.map((p) => <li key={p.name} />)}
          </ol>
          <ol className="work__list">
            {projects.map((p, i) => (
              <li key={p.name} className="work__item">
                <img className="work__img" src={p.img} alt={p.alt} loading="lazy" decoding="async" />
                <div className="work__info">
                  <p className="work__meta">{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')} · {p.kind}</p>
                  <h3 className="work__name">{p.name}</h3>
                  <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="work__links">
                    <a className="pill pill--dark" href={p.href} target="_blank" rel="noopener noreferrer">
                      {p.cta} <span className="pill__dot" aria-hidden="true"><Arrow /></span>
                    </a>
                    {p.alt2 && (
                      <a className="pill pill--ghost" href={p.alt2.href} target="_blank" rel="noopener noreferrer">{p.alt2.label}</a>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 9 · Gallery fan */}
        <section id="gallery" className="scene s-gallery" data-scene="gallery" aria-labelledby="gal-h">
          <div className="gal__head">
            <p className="eyebrow eyebrow--lemon">@{person.githubLabel}</p>
            <h2 id="gal-h" className="h-l">More on <Em>GitHub.</Em></h2>
            <ul className="more">
              {moreWork.map((m) => (
                <li key={m.name}>
                  <a href={m.href} target="_blank" rel="noopener noreferrer"><b>{m.name}</b> <span>{m.kind}</span></a>
                </li>
              ))}
            </ul>
            <a className="pill pill--solid" href={person.github} target="_blank" rel="noopener noreferrer">Follow <Arrow /></a>
          </div>
          <div className="fan" aria-hidden="true">
            {projects.map((p) => (
              <figure key={p.name} className="fan__card">
                <img src={p.img} alt="" loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </section>

        {/* 10 · Game lab */}
        <section id="lab" className="scene s-lab" data-scene="lab" aria-labelledby="lab-h">
          <GameLab />
        </section>

        {/* 10b · Games gallery */}
        <section id="games" className="scene s-games" data-scene="games" aria-labelledby="games-h">
          <div className="games">
            <header className="games__head">
              <p className="eyebrow eyebrow--lemon">{games.length} of {gamesPlanned} · Android</p>
              <h2 id="games-h" className="h-l">3D <Em>games.</Em></h2>
              <a className="pill pill--solid" href={gamesRepo} target="_blank" rel="noopener noreferrer">All games <Arrow /></a>
            </header>
            <ol className="games__grid">
              {games.map((g) => (
                <li key={g.n} className="game">
                  <img src={g.img} alt={`${g.name} gameplay`} loading="lazy" decoding="async" />
                  <div className="game__info">
                    <h3>{g.name}</h3>
                    <p>{g.tag}</p>
                  </div>
                  <a className="game__apk" href={g.apk} target="_blank" rel="noopener noreferrer" aria-label={`Download ${g.name} APK`}>APK</a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 11 · Stack (menu list) */}
        <section id="stack" className="scene s-stack" data-scene="stack" aria-labelledby="stack-h">
          <div className="stack__inner">
            <p className="eyebrow eyebrow--ember"><span className="dot" /> Stack</p>
            <h2 id="stack-h" className="h-l">My <Em>stack.</Em></h2>
            <p className="stats">
              {stats.map((s) => (
                <span key={s.l}><Em>{s.l}</Em> <b>{s.v}</b></span>
              ))}
            </p>
            <ul className="stack__list">
              {stack.map((s, i) => (
                <li key={s.name} className="stack__row" tabIndex={0}
                  onMouseEnter={(e) => { movePreview(e.clientX, e.clientY); setPreview(i); }} onMouseLeave={() => setPreview(null)}
                  onFocus={(e) => { const r = e.currentTarget.getBoundingClientRect(); movePreview(r.right - 280, r.top); setPreview(i); }} onBlur={() => setPreview(null)}
                  onMouseMove={(e) => movePreview(e.clientX, e.clientY)}>
                  <span className="stack__icon" aria-hidden="true">{s.icon}</span>
                  <span className="stack__text"><b>{s.name}</b><small>{s.note}</small></span>
                  <span className="stack__tag">{s.tag}</span>
                </li>
              ))}
            </ul>
          </div>
          <div ref={previewRef} className={`preview ${preview !== null ? 'is-on' : ''}`} aria-hidden="true">
            {preview !== null && (stack[preview].preview
              ? <><img src={stack[preview].preview} alt="" /><span>{stack[preview].previewAlt}</span></>
              : <><b className="preview__glyph">{stack[preview].icon}</b><span>{stack[preview].name}</span></>)}
          </div>
        </section>

        {/* 12 · About / founder */}
        <section id="about" className="scene s-about paper" data-scene="about" aria-labelledby="about-h">
          <div className="about__mono"><Monogram /></div>
          <div className="about__copy">
            <p className="eyebrow"><span className="dot" /> Founder</p>
            <h2 id="about-h" className="h-xl">Building <Em>Raynuc.</Em></h2>
            <p className="about__who"><b>Rayyan Ahmed</b> <span>Founder &amp; CEO</span></p>
            <ul className="facts">
              <li><b>40+</b> team</li>
              <li><b>2023</b> founded</li>
              <li><b>FAST-NUCES</b> BS SE</li>
            </ul>
            <a className="pill pill--solid" href={person.cv} download>Download CV <Arrow /></a>
          </div>
        </section>

        {/* 13 · Journey */}
        <section id="journey" className="scene s-journey paper" data-scene="journey" aria-labelledby="jr-h">
          <h2 id="jr-h" className="h-l">My <Em>journey.</Em></h2>
          <div className="jr">
            {(['work', 'study'] as const).map((k) => (
              <div key={k} className="jr__col">
                <p className="eyebrow"><span className="dot" /> {k === 'work' ? 'Work' : 'Study'}</p>
                <ol>
                  {journey.filter((j) => j.kind === k).map((j) => (
                    <li key={j.where + j.what} className="jr__row">
                      <span className="jr__when">{j.when}</span>
                      <b className="jr__where">{j.where}</b>
                      <span className="jr__what">{j.what}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* 14 · Places + map */}
        <section id="places" className="scene s-map" data-scene="places" aria-labelledby="map-h">
          <MapPanel places={places} />
        </section>

        {/* 15 · Kind words */}
        <section id="words" className="scene s-words paper" data-scene="words" aria-labelledby="words-h">
          <p className="eyebrow"><span className="dot" /> Kind words</p>
          <h2 id="words-h" className="sr">Kind words</h2>
          <ul className="quotes">
            {quotes.map((q) => (
              <li key={q.who} className="quote">
                <blockquote>“{q.q}”</blockquote>
                <p className="quote__who"><b>{q.who}</b> {q.role}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 16 · Work together */}
        <section id="together" className="scene s-cta" data-scene="together" aria-labelledby="cta-h">
          <p className="eyebrow eyebrow--lemon">Open to work</p>
          <h2 id="cta-h" className="h-xl">Let’s build <Em>together.</Em></h2>
          <ul className="cta__ways">
            <li>Web apps</li><li>Unity games</li><li>Flutter apps</li><li>3D assets</li>
          </ul>
          <a className="pill pill--lemon" href="#contact" onClick={go('contact')}>Hire me <Arrow /></a>
        </section>

        {/* 17 · Contact */}
        <section id="contact" className="scene s-contact paper" data-scene="contact" aria-labelledby="ct-h">
          <p className="eyebrow"><span className="dot" /> Contact</p>
          <h2 id="ct-h" className="h-l">Say <Em>hello.</Em></h2>
          <a className="giant" href={`mailto:${person.email}`}>{person.email}</a>
          <button type="button" className="pill pill--line pill--sm" onClick={copy} aria-live="polite">
            {copied ? 'Copied' : 'Copy email'}
          </button>
          <dl className="cols">
            <div><dt>Email</dt><dd><a href={`mailto:${person.email}`}>{person.email}</a></dd></div>
            <div><dt>Call</dt><dd><a href={person.phoneHref}>{person.phone}</a></dd></div>
            <div><dt>GitHub</dt><dd><a href={person.github} target="_blank" rel="noopener noreferrer">{person.githubLabel}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={person.linkedin} target="_blank" rel="noopener noreferrer">{person.linkedinLabel}</a></dd></div>
            <div><dt>City</dt><dd>{person.city}</dd></div>
          </dl>
        </section>

        {/* 18 · Footer */}
        <footer id="footer" className="scene s-foot" data-scene="footer">
          <div className="foot__top">
            <a className="pill pill--solid" href={`mailto:${person.email}`}>Email me <Arrow /></a>
            <ul className="foot__links">
              <li><a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={person.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href={person.threads} target="_blank" rel="noopener noreferrer">Threads</a></li>
              <li><a href={person.cv}>CV (PDF)</a></li>
            </ul>
          </div>
          <p className="wordmark" aria-label="Rayyan">RAYY<span>A</span>N</p>
          <div className="foot__base">
            <span>© 2026 Rayyan Ahmed</span>
            <a href="#home" onClick={go('home')}>Back to top</a>
          </div>
        </footer>
      </main>
    </>
  );
}
