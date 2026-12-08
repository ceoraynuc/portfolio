import { MISSION, PROGRAMS, SOURCES, VISION } from '../data/site';
import { ExtIcon } from './Brand';

function Monogram() {
  return (
    <svg viewBox="0 0 300 300" className="monogram" aria-hidden="true">
      <circle cx="150" cy="150" r="140" className="monogram__bg" />
      <path className="draw" d="M70 110 H150 M110 110 V210" />
      <path className="draw" d="M215 120 A50 50 0 1 0 215 200" />
      <path className="draw" d="M150 95 A 95 95 0 1 1 90 215" />
      <path className="draw" d="M200 150 H245 M222 150 V210 M222 150 V125 Q222 110 240 110" />
      <text x="150" y="268" textAnchor="middle" className="monogram__year">1995</text>
    </svg>
  );
}

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__art"><Monogram /></div>
        <div className="about__copy">
          <p className="eyebrow">Our story</p>
          <h2 id="about-title" className="h2">Six citizens, <em className="accent">one idea.</em></h2>
          <p className="about__who">The Citizens Foundation <span className="tag">Karachi · 1995</span></p>
          <p>In 1995, six Karachi citizens — Mushtaq Chhapra, Ateed Riaz, Ahsan M. Saleem, Hamid Jafar, Rashid Abdulla and Arshad Abdulla — set out to tackle Pakistan’s education gap.</p>
          <p>In 1996 they opened five schools in Karachi’s katchi abadis with their own money. About 800 children walked in. The idea grew into one of the largest networks of independently run schools anywhere.</p>
          <p>In 2014, TCF received the Ramon Magsaysay Award — often called Asia’s Nobel Prize.</p>
          <dl className="about__vm">
            <div><dt>Vision</dt><dd>{VISION}</dd></div>
            <div><dt>Mission</dt><dd>{MISSION}</dd></div>
          </dl>
          <p className="tiny muted">Sources: <a href={SOURCES.ssir.url} target="_blank" rel="noopener noreferrer">SSIR</a> · <a href={SOURCES.rmaward.url} target="_blank" rel="noopener noreferrer">Ramon Magsaysay Award Foundation</a> · <a href={SOURCES.tcfHome.url} target="_blank" rel="noopener noreferrer">tcf.org.pk</a></p>
        </div>
      </div>

      <div className="container programs" aria-labelledby="programs-title">
        <h3 id="programs-title" className="h3">What TCF <em className="accent">runs.</em></h3>
        <div className="programs__grid">
          {PROGRAMS.map((p, i) => (
            <article className="program reveal" key={p.name}>
              <span className="program__num">0{i + 1}</span>
              <p className="program__kicker">{p.kicker}</p>
              <h4>{p.name}</h4>
              <p>{p.text}</p>
              <p className="program__fact">{p.fact}</p>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">Source: {SOURCES[p.src].label.split(' — ')[0]} <ExtIcon /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
