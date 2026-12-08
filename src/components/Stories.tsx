import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { RAYYAN } from '../data/story/rayyan';
import { STORIES } from '../data/stories';
import { prefersReducedMotion } from '../lib/sound';
import { Arrow, ExtIcon } from './Brand';

const ART = [
  'radial-gradient(circle at 30% 30%, #f7b9a8, #d8322a)',
  'radial-gradient(circle at 70% 30%, #f3d2a2, #c9682c)',
  'radial-gradient(circle at 40% 70%, #e6c6e9, #8a3f7a)',
];

const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 2);

export default function Stories() {
  const fan = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !fan.current) return;
    const cards = fan.current.querySelectorAll<HTMLElement>('.scard');
    const ctx = gsap.context(() => {
      cards.forEach((c, i) => {
        const mid = (cards.length - 1) / 2;
        gsap.fromTo(c,
          { rotateY: (i - mid) * -24, rotateZ: (i - mid) * 3, y: 60 },
          {
            rotateY: (i - mid) * 8, rotateZ: 0, y: 0, ease: 'none',
            scrollTrigger: { trigger: fan.current, start: 'top 90%', end: 'bottom 40%', scrub: true },
          });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="dark stories" id="stories" aria-labelledby="stories-title">
      <div className="container">
        <div className="stories__head">
          <div>
            <p className="eyebrow">Stories</p>
            <h2 id="stories-title" className="h2">From TCF to <em className="accent">university.</em></h2>
          </div>
          <p className="muted">One featured story from the alumnus who made this site, then a few of the many published by TCF itself.</p>
        </div>

        <article className="featured" aria-labelledby="featured-name">
          <div className="featured__art" aria-hidden="true">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="92" className="f-ring" />
              <path d="M40 140 L100 60 L160 140" className="f-line" />
              <circle cx="100" cy="60" r="7" className="f-dot" />
              <text x="100" y="178" textAnchor="middle" className="f-text">RA</text>
            </svg>
          </div>
          <div className="featured__copy">
            <p className="eyebrow">Featured · alumnus</p>
            <h3 id="featured-name" className="h3">{RAYYAN.name}</h3>
            <p className="muted">{RAYYAN.role}</p>
            <p>{RAYYAN.summary}</p>
            {RAYYAN.quote && <blockquote>“{RAYYAN.quote}”</blockquote>}
            <ol className="journey">
              {RAYYAN.journey.map((j, i) => (
                <li key={j.step}><span className="journey__n">0{i + 1}</span><strong>{j.step}</strong><span>{j.detail}</span></li>
              ))}
            </ol>
            <p className="tiny muted">University offers: {RAYYAN.offers.join(' · ')}</p>
          </div>
        </article>

        <div className="fan" ref={fan}>
          {STORIES.map((s, i) => (
            <article className="scard" key={s.name} >
              <div className="scard__art" aria-hidden="true" style={{ background: ART[i % ART.length] }}><span>{initials(s.name)}</span></div>
              <p className="eyebrow">{s.from}</p>
              <h3>{s.name}</h3>
              <p className="scard__headline">{s.headline}</p>
              <p className="muted">{s.text}</p>
              {s.quote && <blockquote>“{s.quote}”</blockquote>}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="link link--red">Read on tcf.org.pk <ExtIcon /></a>
            </article>
          ))}
        </div>
        <p className="tiny muted center">Summaries of stories published on <a href="https://www.tcf.org.pk/success-stories/" target="_blank" rel="noopener noreferrer">tcf.org.pk/success-stories</a>. Illustrations are original; no photos are used. <a href="https://www.tcf.org.pk/success-stories/" target="_blank" rel="noopener noreferrer" className="link">More stories <Arrow /></a></p>
      </div>
    </section>
  );
}
