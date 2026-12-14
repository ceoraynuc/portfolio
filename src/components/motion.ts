// Scroll + snap stage. A fixed stage holds every scene and one master GSAP timeline.
// The (hidden) native scroll position scrubs the timeline, so animations follow the
// visitor's scroll; when scrolling stops, it settles on the nearest "stop" (a scene's
// resting point). Long parts of the design (projects, lists) take more scrolling.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { live, emit, setScene, setPlace, subscribe } from '@/lib/store';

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

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const small = () => window.innerWidth < 760;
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
  to('.hello__bg, .hello__hint', { opacity: 0 }, 0.15, 0.35);
  // The "opening" lines: black stripes slide open from the centre and reveal the hero.
  tl.to('.hello__bars i', { scaleX: 0, duration: 0.45, stagger: { each: 0.05, from: 'center' } }, 0.45);

  /* ---------------- 2 · Hero ---------------- */
  scene('home', 0.4, 4.3, 3.1);
  fromTo('.s-hero .hero__iam', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.55, 0.3);
  fromTo('.s-hero .hero__l1', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.6, 0.4);
  fromTo('.s-hero .hero__l2', { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1 }, 0.7, 0.4);
  // Outline draws → fills into a black silhouette → the photo appears.
  fromTo('.s-hero .person__line', { strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0 }, 0.8, 1.0);
  fromTo('.s-hero .person__fill', { opacity: 0 }, { opacity: 1 }, 1.95, 0.4);
  fromTo('.s-hero .person__photo', { opacity: 0, clipPath: 'inset(100% 0 0 0)' }, { opacity: 1, clipPath: 'inset(0% 0 0 0)' }, 2.55, 0.5);
  to('.s-hero .person__line', { opacity: 0 }, 2.7, 0.3);
  stop(1.85); // outline fully drawn
  stop(2.4); // black silhouette
  fromTo('.hero__roles li, .hero__where', { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06 }, 1.2, 0.4);
  stop(3.1);
  to('.s-hero .hero__type', { scale: 1.04 }, 3.1, 0.4);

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
  fromTo('.s-skills .person', { scale: 1.08, opacity: 0, transformOrigin: '50% 100%' }, { scale: 1, opacity: 1 }, 4.7, 0.4);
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
  to('.s-skills .person', { opacity: 0, scale: 0.9 }, 7.6, 0.3);
  fromTo('.blob', { scale: 0 }, { scale: 1, ease: 'back.out(2)' }, 7.65, 0.3);
  to('.blob', { scale: 40, ease: 'power2.in' }, 7.95, 0.5);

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

  /* ---------------- 10b · Games gallery ---------------- */
  const gm0 = l0 + 2.3;
  scene('games', gm0, gm0 + 2.4, gm0 + 0.9);
  stop(gm0 + 0.9);
  fromTo('.s-games', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, gm0 - 0.1, 0.4);
  fromTo('.games__head > *', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07 }, gm0 + 0.15, 0.4);
  fromTo('.game', { y: 60, opacity: 0, rotationX: 18 }, { y: 0, opacity: 1, rotationX: 0, stagger: 0.06, ease: 'power2.out' }, gm0 + 0.25, 0.5);
  const gamesOver = () => { const el = $('.games'); return el ? vh() - 20 - (el.scrollHeight + el.offsetTop) : 0; };
  if (gamesOver() < -10) {
    stop(gm0 + 1.6);
    tl.to('.games', { y: () => Math.min(0, gamesOver()), duration: 0.5, ease: 'none' }, gm0 + 1.0);
  }
  to('.games', { opacity: 0, y: -40 }, gm0 + 2.05, 0.3);

  /* ---------------- 11 · Stack ---------------- */
  const k0 = gm0 + 2.35;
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
    onUpdate: () => { const i = Math.floor(pl.v); if (i !== lastPlace) { lastPlace = i; setPlace(i); } },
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

  // ---- Scroll drives the timeline; snapping settles on the nearest stop ----
  const total = tl.duration();
  const UNIT = () => Math.max(460, vh() * (small() ? 0.7 : 0.6));
  const spacer = $('.spacer');
  const sizeSpacer = () => { spacer.style.height = `${total * UNIT() + vh()}px`; };
  sizeSpacer();
  ScrollTrigger.addEventListener('refreshInit', sizeSpacer);
  const stopsP = () => stops.map((t) => t / total);
  let jumping: gsap.core.Tween | null = null;
  const busy = () => !!jumping?.isActive();
  const marqueeEls = $$('.marquee');
  const st = ScrollTrigger.create({
    trigger: spacer,
    start: 'top top',
    end: () => `+=${total * UNIT()}`,
    animation: tl,
    scrub: 0.6,
    invalidateOnRefresh: true,
    snap: {
      // Directional: after any real scroll it settles on the next scene in that direction,
      // so a small scroll never springs back to where it started.
      snapTo: (v: number, self?: ScrollTrigger) => {
        const ps = stopsP();
        if (busy()) return v;
        const eps = 60 / (total * UNIT()); // ignore tiny accidental scrolls
        const on = ps.find((p) => Math.abs(p - v) < eps);
        if (on !== undefined) return on;
        const dir = self?.direction ?? 1;
        if (dir > 0) return ps.find((p) => p > v) ?? ps[ps.length - 1];
        return [...ps].reverse().find((p) => p < v) ?? ps[0];
      },
      duration: { min: 0.35, max: 1.1 },
      delay: 0.12,
      ease: 'power2.inOut',
      inertia: false,
    },
    onUpdate: (self) => {
      const v = Math.min(Math.abs(self.getVelocity()) / 900, 5);
      marqueeEls.forEach((m) => m.style.setProperty('--blur', `${v.toFixed(2)}px`));
    },
  });
  const yFor = (t: number) => st.start + (t / total) * (st.end - st.start);
  const nearest = (t: number) => {
    let best = 0;
    stops.forEach((s, i) => { if (Math.abs(s - t) < Math.abs(stops[best] - t)) best = i; });
    return best;
  };
  const idx = () => nearest(tl.time());
  const goTo = (i: number, opts: { duration?: number } = {}) => {
    i = Math.max(0, Math.min(stops.length - 1, i));
    const target = yFor(stops[i]);
    const dist = Math.abs(target - window.scrollY) / UNIT();
    const duration = opts.duration ?? Math.min(2.2, 0.6 + dist * 0.06);
    jumping?.kill();
    { // cancel a snap that may still be settling
      const sn = st.getTween(true) as unknown as { kill?: () => void; tween?: { kill: () => void } } | undefined;
      if (sn?.tween) sn.tween.kill(); else if (typeof sn?.kill === 'function') sn.kill();
    }
    const o = { y: window.scrollY };
    if (duration < 0.05) { window.scrollTo(0, target); st.update(); return; }
    jumping = gsap.to(o, { y: target, duration, ease: 'power3.inOut', onUpdate: () => window.scrollTo(0, o.y) });
  };
  const go = (id: string) => {
    const t = marks[id];
    if (t !== undefined) goTo(nearest(t));
  };

  // Keyboard focus into a scene that isn't on screen brings it on screen.
  const onFocus = (e: FocusEvent) => {
    const s = (e.target as HTMLElement).closest?.('.scene') as HTMLElement | null;
    if (!s || s.classList.contains('is-active')) return;
    const id = s.id || s.dataset.scene || '';
    const t = marks[id];
    if (t !== undefined) goTo(nearest(t), { duration: 0 });
  };
  document.addEventListener('focusin', onFocus);

  // Game: freeze page scrolling while playing.
  const unsub = subscribe(() => {
    document.documentElement.classList.toggle('is-playing', live.playing);
  });

  // Deep links (#work etc.)
  const hash = location.hash.slice(1);
  if (hash && marks[hash] !== undefined) requestAnimationFrame(() => go(hash));
  else window.scrollTo(0, 0);

  ScrollTrigger.addEventListener('refreshInit', placeFan);
  const onResize = () => ScrollTrigger.refresh();
  window.addEventListener('orientationchange', onResize);
  // Small hook for automated tests / screenshots.
  (window as unknown as { __ra: unknown }).__ra = {
    marks, stops, tl, go, goTo, idx, busy, yFor,
    total: tl.duration(),
    ranges: ranges.map((r) => ({ id: r.id, start: r.start, end: r.end })),
  };
  html.classList.add('motion-ready');
  emit();

  return {
    go,
    destroy: () => {
      document.removeEventListener('focusin', onFocus);
      window.removeEventListener('orientationchange', onResize);
      ScrollTrigger.removeEventListener('refreshInit', sizeSpacer);
      ScrollTrigger.removeEventListener('refreshInit', placeFan);
      unsub();
      jumping?.kill();
      st.kill();
      tl.kill();
      helloLoop.kill();
    },
  };
}
