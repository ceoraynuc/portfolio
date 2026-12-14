// Scene-stepping stage. The page never scrolls: a fixed stage holds every scene and one
// master GSAP timeline. Each wheel gesture, touch swipe or key press moves exactly one
// "stop" forward or back, plays the animation in between, and then rests there.
import gsap from 'gsap';
import { live, emit, setScene, setPlace } from '@/lib/store';
import { sfx } from '@/lib/sound';

type Api = { go: (id: string) => void; destroy: () => void };

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];

function calm(): Api {
  // Reduced motion: plain stacked page, normal (hidden-bar) scrolling, no pins.
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' });
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && setScene((e.target as HTMLElement).dataset.scene || '')),
    { rootMargin: '-45% 0px -45% 0px' },
  );
  $$('.scene').forEach((s) => io.observe(s));
  return { go, destroy: () => io.disconnect() };
}

export function initMotion(): Api {
  const html = document.documentElement;
  if (!html.classList.contains('motion')) return calm();

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  const vw = () => window.innerWidth;
  const vh = () => window.innerHeight;

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  const ranges: { id: string; el: HTMLElement; start: number; end: number }[] = [];
  const marks: Record<string, number> = {};
  const stops: number[] = [];
  const stop = (t: number) => stops.push(+t.toFixed(3));


  /** Register a scene's life on the timeline. `mark` is where nav links land. */
  function scene(id: string, start: number, end: number, mark = start + 0.6) {
    const el = document.getElementById(id) ?? ($(`[data-scene="${id}"]`) as HTMLElement);
    ranges.push({ id: el.dataset.scene || id, el, start, end });
    marks[el.id || id] = mark;
    return el;
  }
  const to = (target: gsap.TweenTarget, vars: gsap.TweenVars, at: number, dur: number) =>
    tl.to(target, { ...vars, duration: dur }, at);
  const fromTo = (target: gsap.TweenTarget, a: gsap.TweenVars, b: gsap.TweenVars, at: number, dur: number) =>
    tl.fromTo(target, a, { ...b, duration: dur, immediateRender: true }, at);

  /* ---------------- 1 · Hello ---------------- */
  scene('hello', 0, 1.05, 0);
  stop(0);
  const words = $$('.hello__w');
  // A calm welcome: each hello fades/slides in, then out, ending on "Hello."
  const helloLoop = gsap.timeline({ delay: 0.35 });
  gsap.set(words, { autoAlpha: 0, yPercent: 30 });
  words.forEach((w, i) => {
    const at = i * 0.62;
    helloLoop.to(w, { autoAlpha: 1, yPercent: 0, duration: 0.32, ease: 'power2.out' }, at);
    if (i < words.length - 1) helloLoop.to(w, { autoAlpha: 0, yPercent: -30, duration: 0.26, ease: 'power2.in' }, at + 0.38);
  });
  to('.hello__words', { y: -40, opacity: 0 }, 0.1, 0.35);
  to('.hello__hint', { opacity: 0 }, 0.1, 0.25);
  fromTo('.s-hello', { backgroundColor: 'rgba(0,0,0,1)' }, { backgroundColor: 'rgba(0,0,0,0)' }, 0.35, 0.55);

  /* ---------------- 2 · Hero ---------------- */
  scene('home', 0.4, 4.3, 2.3);
  fromTo('.s-hero .hero__iam', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.55, 0.3);
  fromTo('.s-hero .hero__l1', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.6, 0.4);
  fromTo('.s-hero .hero__l2', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.7, 0.4);
  fromTo('.hero__mark .mk-disc', { scale: 0.4, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, ease: 'back.out(1.5)' }, 0.8, 0.5);
  fromTo('.hero__mark .mk-line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.18, ease: 'power2.inOut' }, 1.0, 0.8);
  fromTo('.hero__mark .mk-dot', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, ease: 'back.out(3)' }, 1.85, 0.3);
  fromTo('.hero__roles li, .hero__where', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06 }, 1.2, 0.4);
  stop(2.3);
  to('.s-hero .hero__type', { scale: 1.06 }, 2.3, 1.4);
  to('.hero__mark', { rotation: -8, scale: 1.08 }, 2.3, 1.4);

/* ---------------- 3 · Colour wipe ---------------- */
  scene('wipe', 3.4, 5.3);
  fromTo('.wipe__panel', { clipPath: 'circle(0% at 50% 60%)' }, { clipPath: 'circle(150% at 50% 60%)' }, 3.4, 0.6);
  fromTo('.shape', { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, ease: 'back.out(2)', stagger: 0.04 }, 3.65, 0.5);
  $$('.shape').forEach((s, i) => to(s, { y: (i % 2 ? -1 : 1) * 80, x: (i % 3 - 1) * 60, rotation: (i % 2 ? 140 : -120) }, 4.1, 1.2));
  fromTo('.wipe__word', { xPercent: 40, opacity: 0 }, { xPercent: 0, opacity: 1 }, 3.7, 0.6);
  stop(4.25);
  to('.wipe__word', { xPercent: -60, opacity: 0 }, 4.6, 0.6);
  to('.s-wipe', { clipPath: 'inset(0% 0% 100% 0%)' }, 4.75, 0.55);

  /* ---------------- 4 · Skills ---------------- */
  scene('skills', 4.7, 8.5);
  fromTo('.skills__core', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: 'back.out(1.6)' }, 4.7, 0.45);
  fromTo('.skills__core .mk-line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.15 }, 4.9, 0.6);
  fromTo('.marquee--ink .marquee__track', { xPercent: 0 }, { xPercent: -45 }, 4.7, 2.2);
  fromTo('.marquee--cobalt .marquee__track', { xPercent: -45 }, { xPercent: 0 }, 4.7, 2.2);
  stop(5.9);
  stop(7.05);
  to('.marquee', { opacity: 0, scaleY: 0.2 }, 6.45, 0.35);
  const chipEls = $$('.chip');
  chipEls.forEach((c, i) => {
    const box = c.offsetParent as HTMLElement;
    const dx = () => vw() / 2 - (c.offsetLeft + box.offsetLeft);
    const dy = () => vh() * 0.46 - (c.offsetTop + box.offsetTop);
    tl.fromTo(c, { x: dx, y: dy, scale: 0, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.6)', immediateRender: true }, 6.55 + i * 0.018);
    tl.to(c, { x: dx, y: dy, scale: 0.2, opacity: 0, duration: 0.4, ease: 'power2.in' }, 7.35 + (chipEls.length - i) * 0.01);
  });
  fromTo('.confetti', { scale: 0.3, opacity: 0 }, { scale: 1.15, opacity: 1 }, 6.6, 0.45);
  to('.confetti', { scale: 1.6, opacity: 0 }, 7.1, 0.4);
  to('.skills__core svg', { opacity: 0, scale: 0.6 }, 7.55, 0.25);
  to('.skills__core', { scale: 14, ease: 'power2.in' }, 7.8, 0.6);

  /* ---------------- 5 · Blue devices ---------------- */
  scene('apps', 8.35, 10.8, 9.3);
  stop(9.3);
  $$('.waves path').forEach((p, i) => fromTo(p, { y: 40 + i * 30 }, { y: -40 - i * 20 }, 8.35, 2.4));
  fromTo('.dv-1', { yPercent: 80, rotationX: 40, opacity: 0 }, { yPercent: 0, rotationX: 0, opacity: 1, ease: 'power2.out' }, 8.4, 0.7);
  fromTo('.dv-2', { xPercent: -160, rotation: -30, opacity: 0 }, { xPercent: 0, rotation: -8, opacity: 1, ease: 'power2.out' }, 8.55, 0.7);
  fromTo('.dv-3', { xPercent: 160, rotation: 30, opacity: 0 }, { xPercent: 0, rotation: 9, opacity: 1, ease: 'power2.out' }, 8.7, 0.7);
  to('.dv-1', { rotationY: -10, y: -14 }, 9.2, 0.9);
  to('.dv-2', { rotation: -3, y: -40 }, 9.2, 0.9);
  to('.dv-3', { rotation: 4, y: 30 }, 9.2, 0.9);
  fromTo('.blue__label', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1 }, 9.0, 0.4);
  to('.devices', { yPercent: -50, opacity: 0, scale: 0.9 }, 10.15, 0.5);

  /* ---------------- 6 · Intro + orb ---------------- */
  scene('intro', 10.2, 12.75, 11.2);
  stop(11.2);
  fromTo('.s-intro', { clipPath: 'circle(0% at 72% 50%)' }, { clipPath: 'circle(150% at 72% 50%)', ease: 'power1.in' }, 10.2, 0.6);
  fromTo('.s-intro .eyebrow, .s-intro .h-xl, .s-intro .row', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, 10.6, 0.45);
  fromTo('.intro__orb', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: 'power2.out' }, 10.4, 0.5);
  to('.intro__copy', { x: -60, opacity: 0 }, 12.15, 0.4);
  to('.intro__orb', { scale: 0.35, opacity: 0 }, 12.15, 0.45);

  /* ---------------- 7 · Process ring ---------------- */
  scene('process', 12.3, 15.45, 13.05);
  fromTo('.s-ring', { opacity: 0 }, { opacity: 1 }, 12.3, 0.3);
  fromTo('.s-ring .eyebrow, .s-ring .h-xl', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, 12.4, 0.4);
  fromTo('.ring__track', { strokeDashoffset: 1 }, { strokeDashoffset: 0 }, 12.4, 0.5);
  fromTo('.ring__step', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, ease: 'back.out(2)', stagger: 0.06 }, 12.6, 0.35);
  const nums = $$('.ring__num');
  const rwords = $$('.ring__word');
  const stepEls = $$('.ring__step');
  gsap.set([...nums.slice(1), ...rwords.slice(1)], { yPercent: 100, opacity: 0 });
  const s0 = 12.9;
  const sd = 0.55;
  fromTo('.ring__dot', { rotation: 0 }, { rotation: 270 }, s0, sd * 3);
  fromTo('.ring__prog', { strokeDashoffset: 1 }, { strokeDashoffset: 0.25 }, s0, sd * 3);
  stepEls.forEach((el, i) => {
    stop(s0 + i * sd + 0.15);
    const at = s0 + i * sd - 0.1;
    to(el, { backgroundColor: '#2B3BFF', color: '#ffffff', borderColor: '#2B3BFF', scale: 1.08 }, Math.max(at, s0 - 0.1), 0.12);
    if (i < stepEls.length - 1) to(el, { backgroundColor: '#ffffff', color: '#0A0A0A', borderColor: 'rgba(10,10,10,0.15)', scale: 1 }, s0 + (i + 1) * sd - 0.1, 0.12);
    if (i > 0) {
      to([nums[i - 1], rwords[i - 1]], { yPercent: -100, opacity: 0 }, at, 0.2);
      to([nums[i], rwords[i]], { yPercent: 0, opacity: 1 }, at + 0.05, 0.2);
    }
  });
  fromTo('.s-work', { clipPath: 'inset(100% 0% 0% 0% round 40px 40px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', ease: 'power2.inOut' }, 15.0, 0.5);

  /* ---------------- 8 · Selected work ---------------- */
  const P = $$('.work__item').length;
  const w0 = 15.9;
  const wd = 0.8;
  scene('work', 15.0, 15.9 + P * wd + 0.3, w0 + 0.1);
  fromTo('.work__head', { y: 40, opacity: 0 }, { y: 0, opacity: 1 }, 15.2, 0.3);
  to('.work__head', { y: -30, opacity: 0 }, 15.7, 0.25);
  const proxy = { v: 0 };
  tl.fromTo(proxy, { v: 0 }, { v: P - 1, duration: (P - 1) * wd, onUpdate: () => { live.work = proxy.v; }, immediateRender: false }, w0 + 0.2);
  fromTo('.work__space', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1 }, 15.8, 0.4);
  fromTo('.work__dots', { opacity: 0, x: -20 }, { opacity: 1, x: 0 }, 15.6, 0.3);
  const items = $$('.work__item');
  const dots = $$('.work__dots li');
  items.forEach((it, i) => {
    const at = w0 + 0.2 + i * wd;
    stop(at);
    if (i > 0) fromTo(it, { y: 50, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out' }, at - 0.3, 0.28);
    else fromTo(it, { y: 50, opacity: 0 }, { y: 0, opacity: 1 }, w0 - 0.1, 0.28);
    if (i < P - 1) to(it, { y: -50, opacity: 0, ease: 'power2.in' }, at + wd * 0.45, 0.22);
    to(dots[i], { scaleY: 2.6, backgroundColor: '#FFD23F' }, Math.max(at - 0.35, w0 - 0.1), 0.12);
    if (i < P - 1) to(dots[i], { scaleY: 1, backgroundColor: 'rgba(255,255,255,0.3)' }, at + wd * 0.5, 0.12);
  });
  const wEnd = 15.9 + P * wd;
  to('.work__space, .work__list, .work__dots', { opacity: 0, y: -40 }, wEnd - 0.2, 0.4);

  /* ---------------- 9 · Gallery ---------------- */
  const g0 = wEnd - 0.15;
  scene('gallery', g0, g0 + 2.3, g0 + 0.75);
  stop(g0 + 0.75);
  stop(g0 + 1.6);
  fromTo('.gal__head > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07 }, g0 + 0.1, 0.4);
  const cards = $$('.fan__card');
  const fanStep = 360 / cards.length;
  const placeFan = () => {
    const w = cards[0]?.offsetWidth || 260;
    const R = (w / 2 / Math.tan(Math.PI / cards.length)) * 1.6;
    cards.forEach((c, i) => gsap.set(c, { rotationY: i * fanStep, transformOrigin: `50% 50% ${-R}px` }));
  };
  placeFan();
  fromTo('.fan', { rotationY: 60, opacity: 0, yPercent: 20 }, { rotationY: 0, opacity: 1, yPercent: 0, ease: 'power2.out' }, g0 + 0.1, 0.6);
  to('.fan', { rotationY: -200 }, g0 + 0.7, 1.4);
  to('.s-gallery > *', { opacity: 0, y: -30 }, g0 + 1.95, 0.3);

  /* ---------------- 10 · Lab ---------------- */
  const l0 = g0 + 2.1;
  scene('lab', l0, l0 + 2.5, l0 + 0.8);
  stop(l0 + 0.8);
  fromTo('.lab__copy > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07 }, l0 + 0.1, 0.45);
  fromTo('.arena', { scale: 0.9, opacity: 0, rotationX: 12 }, { scale: 1, opacity: 1, rotationX: 0, ease: 'power2.out' }, l0 + 0.2, 0.5);
  to('.lab', { opacity: 0, y: -40 }, l0 + 2.1, 0.35);

  /* ---------------- 11 · Stack ---------------- */
  const k0 = l0 + 2.35;
  scene('stack', k0, k0 + 3.0, k0 + 1.0);
  stop(k0 + 1.0);
  const stackOver = () => { const el = $('.stack__inner'); return vh() - 40 - (el.scrollHeight + el.offsetTop); };
  if (stackOver() < -20) stop(k0 + 2.4);
  fromTo('.stack__inner > .eyebrow, .stack__inner > .h-l, .stats > span', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06 }, k0 + 0.1, 0.4);
  fromTo('.stack__row', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04 }, k0 + 0.35, 0.5);
  tl.to('.stack__inner', {
    y: () => Math.min(0, vh() - 40 - ($('.stack__inner').scrollHeight + $('.stack__inner').offsetTop)),
    duration: 1.4,
  }, k0 + 1.0);
  fromTo('.s-about', { clipPath: 'inset(100% 0% 0% 0% round 40px 40px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', ease: 'power2.inOut' }, k0 + 2.6, 0.45);

  /* ---------------- 12 · About ---------------- */
  const a0 = k0 + 2.6;
  scene('about', a0, a0 + 2.4, a0 + 1.45);
  stop(a0 + 1.45);
  fromTo('.mono__disc', { scale: 0.5, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, ease: 'back.out(1.4)' }, a0 + 0.3, 0.4);
  fromTo('.mono__ring', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.15 }, a0 + 0.4, 0.7);
  fromTo('.mono__glyph', { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: 0.2 }, a0 + 0.6, 0.7);
  fromTo('.about__copy > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07 }, a0 + 0.5, 0.45);
  to('.about__mono', { x: -80, opacity: 0 }, a0 + 2.0, 0.4);
  to('.about__copy', { x: 80, opacity: 0 }, a0 + 2.0, 0.4);

  /* ---------------- 13 · Journey ---------------- */
  const j0 = a0 + 2.15;
  scene('journey', j0, j0 + 2.6, j0 + 1.0);
  stop(j0 + 1.0);
  { const el = $('.jr'); if (vh() - 30 - (el.offsetTop + el.scrollHeight) < -20) stop(j0 + 2.1); }
  fromTo('.s-journey .h-l', { y: 40, opacity: 0 }, { y: 0, opacity: 1 }, j0 + 0.1, 0.35);
  fromTo('.jr__col .eyebrow', { opacity: 0 }, { opacity: 1 }, j0 + 0.25, 0.3);
  fromTo('.jr__row', { x: -30, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.05 }, j0 + 0.3, 0.6);
  tl.to('.jr', {
    y: () => { const el = $('.jr'); return Math.min(0, vh() - 30 - (el.offsetTop + el.scrollHeight)); },
    duration: 1.1,
  }, j0 + 1.0);
  to('.s-journey > *', { opacity: 0, y: -30 }, j0 + 2.25, 0.3);

  /* ---------------- 14 · Places ---------------- */
  const m0 = j0 + 2.4;
  scene('places', m0, m0 + 2.9, m0 + 0.9);
  [0, 1, 2].forEach((i) => stop(m0 + 0.9 + i * 0.6));
  fromTo('.s-map', { opacity: 0 }, { opacity: 1 }, m0, 0.3);
  fromTo('.map__copy > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07 }, m0 + 0.1, 0.4);
  fromTo('.map__frame', { y: 60, opacity: 0, rotationX: 10 }, { y: 0, opacity: 1, rotationX: 0 }, m0 + 0.2, 0.5);
  const pl = { v: 0 };
  let lastPlace = -1;
  tl.fromTo(pl, { v: 0 }, {
    v: 2.99, duration: 1.8, immediateRender: false,
    onUpdate: () => { const i = Math.floor(pl.v); if (i !== lastPlace) { lastPlace = i; setPlace(i); sfx.tick(); } },
  }, m0 + 0.6);
  to('.s-map .map', { opacity: 0, y: -30 }, m0 + 2.55, 0.3);

  /* ---------------- 15 · Kind words ---------------- */
  const q0 = m0 + 2.7;
  const qs = $$('.quote');
  scene('words', q0, q0 + 0.5 + qs.length * 0.5 + 0.3, q0 + 0.5);
  fromTo('.s-words', { opacity: 0 }, { opacity: 1 }, q0, 0.25);
  fromTo('.s-words .eyebrow', { y: 20, opacity: 0 }, { y: 0, opacity: 1 }, q0 + 0.1, 0.3);
  qs.forEach((q, i) => {
    const at = q0 + 0.25 + i * 0.5;
    stop(at + 0.25);
    fromTo(q, { yPercent: 40, opacity: 0, filter: 'blur(10px)' }, { yPercent: 0, opacity: 1, filter: 'blur(0px)' }, at, 0.22);
    if (i < qs.length - 1) to(q, { yPercent: -40, opacity: 0, filter: 'blur(10px)' }, at + 0.38, 0.18);
  });
  const c0 = q0 + 0.5 + qs.length * 0.5;
  fromTo('.s-cta', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(150% at 50% 50%)', ease: 'power1.in' }, c0 - 0.2, 0.5);

  /* ---------------- 16 · Together ---------------- */
  scene('together', c0 - 0.2, c0 + 1.6, c0 + 0.75);
  stop(c0 + 0.75);
  fromTo('.s-cta > *', { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, c0 + 0.1, 0.45);
  fromTo('.s-contact', { yPercent: 100 }, { yPercent: 0, ease: 'power2.inOut' }, c0 + 1.2, 0.45);

  /* ---------------- 17 · Contact ---------------- */
  const t0 = c0 + 1.2;
  scene('contact', t0, t0 + 2.2, t0 + 1.3);
  stop(t0 + 1.3);
  fromTo('.s-contact .eyebrow, .s-contact .h-l', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08 }, t0 + 0.35, 0.35);
  fromTo('.giant', { clipPath: 'inset(0 100% 0 0)', x: -40 }, { clipPath: 'inset(0 0% 0 0)', x: 0, ease: 'power2.out' }, t0 + 0.5, 0.5);
  fromTo('.s-contact .pill, .cols > div', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06 }, t0 + 0.7, 0.45);
  fromTo('.s-foot', { yPercent: 100 }, { yPercent: 0, ease: 'power2.inOut' }, t0 + 1.8, 0.45);

  /* ---------------- 18 · Footer ---------------- */
  const f0 = t0 + 1.8;
  scene('footer', f0, f0 + 1.4 + 0.001, f0 + 1.4);
  fromTo('.wordmark', { yPercent: 60, opacity: 0, letterSpacing: '0.2em' }, { yPercent: 0, opacity: 1, letterSpacing: '-0.04em', ease: 'power2.out' }, f0 + 0.3, 0.7);
  fromTo('.foot__top, .foot__base', { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, f0 + 0.5, 0.4);
  tl.set({}, {}, f0 + 1.4); // tail
  stop(f0 + 1.4);
  ranges[ranges.length - 1].end = Infinity; // footer stays at the very end

  /* ---------------- Drive it ---------------- */
  stops.sort((a, b) => a - b);
  const uniq = stops.filter((t, i) => i === 0 || t - stops[i - 1] > 0.05);
  stops.length = 0;
  stops.push(...uniq);

  let current = '';
  const marqueeEls = $$('.marquee');
  // Active scene follows the timeline's playhead, so UI matches what's on screen.
  const onTick = () => {
    const t = tl.time();
    let id = ranges[0].id;
    let el = ranges[0].el;
    for (const r of ranges) {
      const on = t >= r.start && t < r.end;
      r.el.classList.toggle('is-live', on);
      if (on) { id = r.id; el = r.el; }
    }
    if (id !== current) {
      ranges.forEach((r) => r.el.classList.toggle('is-active', r.el === el));
      current = id;
      setScene(id);
    }
  };
  tl.eventCallback('onUpdate', onTick);
  tl.time(0);
  onTick();

  let idx = 0;
  let anim: gsap.core.Tween | null = null;
  const busy = () => !!anim && anim.isActive();
  const nearest = (t: number) => {
    let best = 0;
    stops.forEach((s, i) => { if (Math.abs(s - t) < Math.abs(stops[best] - t)) best = i; });
    return best;
  };
  let lastT = 0;
  let lastNow = 0;
  const goTo = (i: number, opts: { duration?: number; sound?: boolean } = {}) => {
    i = Math.max(0, Math.min(stops.length - 1, i));
    const target = stops[i];
    const from = tl.time();
    if (Math.abs(target - from) < 0.001) { idx = i; return; }
    const dist = Math.abs(target - from);
    const duration = opts.duration ?? Math.min(2.2, Math.max(0.75, dist * 0.55));
    idx = i;
    anim?.kill();
    if (opts.sound !== false) sfx.step(i, target > from ? 1 : -1);
    lastT = from;
    lastNow = performance.now();
    anim = gsap.to(tl, {
      time: target,
      duration,
      ease: dist > 4 ? 'power3.inOut' : 'power2.inOut',
      onUpdate: () => {
        const now = performance.now();
        const v = Math.abs(tl.time() - lastT) / Math.max(1, now - lastNow);
        lastT = tl.time(); lastNow = now;
        const b = Math.min(v * 2200, 5).toFixed(2);
        marqueeEls.forEach((m) => m.style.setProperty('--blur', `${b}px`));
      },
      onComplete: () => marqueeEls.forEach((m) => m.style.setProperty('--blur', '0px')),
    });
  };
  const step = (dir: 1 | -1) => {
    if (live.playing || busy()) return;
    goTo(idx + dir);
  };
  const jump = (t: number, immediate = false) => {
    const i = nearest(t);
    if (immediate) { anim?.kill(); idx = i; tl.time(stops[i]); return; }
    goTo(i);
  };

  // ---- Input: wheel / trackpad. One gesture = one step (inertia tail ignored). ----
  let gestureEnd = 0;
  let consumed = false;
  let acc = 0;
  const onWheel = (e: WheelEvent) => {
    if ((e.target as Element)?.closest?.('.arena.is-playing')) return;
    e.preventDefault();
    const now = performance.now();
    if (now > gestureEnd) { consumed = busy(); acc = 0; } // a new gesture starts after a quiet gap
    gestureEnd = now + 240;
    if (consumed) return;
    acc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : 0;
    if (Math.abs(acc) >= 24) {
      consumed = true;
      step(acc > 0 ? 1 : -1);
    }
  };
  window.addEventListener('wheel', onWheel, { passive: false });

  // ---- Input: touch swipes ----
  let ty = 0, tx = 0, tOn = false;
  const onTouchStart = (e: TouchEvent) => {
    tOn = !(e.target as Element)?.closest?.('.arena.is-playing');
    ty = e.touches[0].clientY; tx = e.touches[0].clientX;
  };
  const onTouchMove = (e: TouchEvent) => { if (tOn && e.cancelable) e.preventDefault(); };
  const onTouchEnd = (e: TouchEvent) => {
    if (!tOn) return;
    const t = e.changedTouches[0];
    const dy = ty - t.clientY, dx = tx - t.clientX;
    if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) step(dy > 0 ? 1 : -1);
  };
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchmove', onTouchMove, { passive: false });
  window.addEventListener('touchend', onTouchEnd, { passive: true });

  // ---- Input: keyboard ----
  const onKey = (e: KeyboardEvent) => {
    if (live.playing || e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target as HTMLElement;
    if (t?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    const onControl = !!t?.closest?.('button, a, [role="button"]');
    let dir: 0 | 1 | -1 = 0;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !onControl && !e.shiftKey)) dir = 1;
    else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && !onControl && e.shiftKey)) dir = -1;
    else if (e.key === 'Home') { e.preventDefault(); goTo(0); return; }
    else if (e.key === 'End') { e.preventDefault(); goTo(stops.length - 1); return; }
    if (!dir) return;
    e.preventDefault();
    if (!e.repeat || !busy()) step(dir);
  };
  window.addEventListener('keydown', onKey);

  const go = (id: string) => {
    const t = marks[id];
    if (t !== undefined) jump(t);
  };

  // Keyboard focus into a scene that isn't on screen brings it on screen.
  const onFocus = (e: FocusEvent) => {
    const s = (e.target as HTMLElement).closest?.('.scene') as HTMLElement | null;
    if (!s || s.classList.contains('is-active')) return;
    const id = s.id || s.dataset.scene || '';
    const t = marks[id];
    if (t !== undefined) jump(t, true);
  };
  document.addEventListener('focusin', onFocus);

  // Deep links (#work etc.)
  const hash = location.hash.slice(1);
  if (hash && marks[hash] !== undefined) jump(marks[hash], true);

  // Resize: recompute function-based values (chip positions, list offsets, fan radius).
  let rz = 0;
  const onResize = () => {
    clearTimeout(rz);
    rz = window.setTimeout(() => {
      const t = tl.time();
      placeFan();
      tl.invalidate();
      tl.time(0); tl.time(t);
    }, 200);
  };
  window.addEventListener('resize', onResize);
  // Small hook for automated tests / screenshots.
  (window as unknown as { __ra: unknown }).__ra = {
    marks, stops, tl, go, step, goTo, idx: () => idx, busy,
    total: tl.duration(),
    ranges: ranges.map((r) => ({ id: r.id, start: r.start, end: r.end })),
  };
  html.classList.add('motion-ready');
  emit();

  return {
    go,
    destroy: () => {
      document.removeEventListener('focusin', onFocus);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      anim?.kill();
      tl.kill();
      helloLoop.kill();
    },
  };
}
