import { Arrow } from './Brand';
import { lazy, Suspense } from 'react';
const HeroBook = lazy(() => import('./HeroBook'));
import { VISION } from '../data/site';
import { play } from '../lib/sound';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow reveal">Pakistan · Since 1995</p>
        <h1 id="hero-title" className="hero__title">
          <span className="line"><span>Agents of</span></span>
          <span className="line"><span>positive</span></span>
          <span className="line"><span><em className="accent">change.</em></span></span>
        </h1>
        <p className="hero__lead reveal">
          The Citizens Foundation’s vision: <q>{VISION}</q> This is a student’s tribute to the schools that taught him.
        </p>
        <div className="hero__ctas reveal">
          <a className="pill pill--red pill--lg" href="#donate" onClick={() => play('pop')}>Donate <Arrow /></a>
          <a className="pill pill--outline pill--lg" href="#campuses" onClick={() => play('tick')}>Find a campus <Arrow /></a>
        </div>
      </div>
      <div className="hero__object">
        <Suspense fallback={<div className="book"><div className="book__plate" /></div>}><HeroBook /></Suspense>
      </div>
    </section>
  );
}
