import { useState } from 'react';
import { DONATE, INVOLVED, SOURCES } from '../data/site';
import { play } from '../lib/sound';
import { Arrow, ExtIcon } from './Brand';

const pkr = (n: number) => `Rs ${n.toLocaleString('en-US')}`;

export function GetInvolved() {
  return (
    <section className="involved" id="involved" aria-labelledby="inv-title">
      <div className="container">
        <p className="eyebrow">Get involved</p>
        <h2 id="inv-title" className="h2">Give your <em className="accent">time.</em></h2>
        <div className="involved__grid">
          {INVOLVED.map((v) => (
            <a key={v.name} href={v.url} target="_blank" rel="noopener noreferrer" className="icard">
              <strong>{v.name}</strong>
              <span>{v.text}</span>
              <span className="link link--red">On TCF’s site <ExtIcon /></span>
            </a>
          ))}
        </div>
        <p className="tiny muted">Programme details from <a href={SOURCES.tcfVolunteer.url} target="_blank" rel="noopener noreferrer">tcf.org.pk/volunteer-programmes</a>. Dates and eligibility change — check TCF’s page before applying.</p>
      </div>
    </section>
  );
}

export default function Donate() {
  const [cause, setCause] = useState(DONATE.causes[0].id);
  const [freq, setFreq] = useState<'once' | 'monthly'>('once');
  const [amount, setAmount] = useState<number | null>(5000);
  const [custom, setCustom] = useState('');
  const [step, setStep] = useState(1);

  const value = amount ?? (Number(custom) > 0 ? Math.round(Number(custom)) : 0);
  const causeObj = DONATE.causes.find((c) => c.id === cause)!;
  const yearly = freq === 'monthly' ? value * 12 : value;

  return (
    <section className="donate" id="donate" aria-labelledby="donate-title">
      <div className="container donate__grid">
        <div className="donate__intro">
          <p className="eyebrow">Donate</p>
          <h2 id="donate-title" className="h2">Keep a child in <em className="accent">school.</em></h2>
          <p>Plan your gift here, then finish it on TCF’s official website. <strong>This concept site never takes payments</strong> and shows no bank details.</p>
          <div className="notice" role="note">
            Unofficial student concept by Rayyan Ahmed — not affiliated with The Citizens Foundation. Payment happens only on <a href={DONATE.officialUrl} target="_blank" rel="noopener noreferrer">tcf.org.pk</a>.
          </div>
          <div className="ref">
            <p className="ref__title">What a gift can do <span className="tiny muted">(TCF UK’s published figures, in GBP)</span></p>
            <ul>
              {DONATE.ukReference.map((r) => <li key={r.gbp}><b>£{r.gbp.toLocaleString('en-GB')}</b> {r.text}</li>)}
            </ul>
            <p className="tiny muted">TCF Pakistan doesn’t publish rupee costs per child, so no rupee conversion is shown. Source: <a href={SOURCES.tcfUk.url} target="_blank" rel="noopener noreferrer">tcf-uk.org</a>.</p>
          </div>
        </div>

        <div className="dflow" aria-live="polite">
          <ol className="dflow__steps" aria-label="Donation steps">
            {['Cause', 'Amount', 'Review'].map((s, i) => (
              <li key={s} className={step === i + 1 ? 'is-active' : step > i + 1 ? 'is-done' : ''}>
                <button type="button" onClick={() => setStep(i + 1)} disabled={i + 1 > step} aria-current={step === i + 1 ? 'step' : undefined}>
                  <span>{i + 1}</span>{s}
                </button>
              </li>
            ))}
          </ol>

          {step === 1 && (
            <fieldset className="dflow__panel">
              <legend>Choose a cause</legend>
              <div className="opts">
                {DONATE.causes.map((c) => (
                  <label key={c.id} className={`opt ${cause === c.id ? 'is-active' : ''}`}>
                    <input type="radio" name="cause" value={c.id} checked={cause === c.id} onChange={() => { setCause(c.id); play('tick'); }} />
                    <strong>{c.name}</strong>
                    <span>{c.note}</span>
                  </label>
                ))}
              </div>
              <button type="button" className="pill pill--red pill--lg" onClick={() => { setStep(2); play('pop'); }}>Next: amount <Arrow /></button>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="dflow__panel">
              <legend>How often, and how much?</legend>
              <div className="seg" role="radiogroup" aria-label="Frequency">
                {(['once', 'monthly'] as const).map((f) => (
                  <button key={f} type="button" role="radio" aria-checked={freq === f} className={freq === f ? 'is-active' : ''} onClick={() => { setFreq(f); play('tick'); }}>
                    {f === 'once' ? 'Give once' : 'Monthly'}
                  </button>
                ))}
              </div>
              <div className="amounts" role="radiogroup" aria-label="Amount in Pakistani rupees">
                {DONATE.presets.map((p) => (
                  <button key={p} type="button" role="radio" aria-checked={amount === p} className={`amt ${amount === p ? 'is-active' : ''}`} onClick={() => { setAmount(p); setCustom(''); play('tick'); }}>
                    {pkr(p)}
                  </button>
                ))}
                <label className={`amt amt--custom ${amount === null ? 'is-active' : ''}`}>
                  <span>Other (Rs)</span>
                  <input
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="Amount"
                    value={custom}
                    aria-label="Custom amount in rupees"
                    onFocus={() => setAmount(null)}
                    onChange={(e) => { setAmount(null); setCustom(e.target.value.replace(/[^0-9]/g, '').slice(0, 9)); }}
                  />
                </label>
              </div>
              <p className="dflow__sum">{value > 0 ? <>{pkr(value)}{freq === 'monthly' ? ' a month' : ' once'} for <b>{causeObj.name}</b>{freq === 'monthly' && <> — {pkr(yearly)} over a year</>}.</> : 'Enter an amount to continue.'}</p>
              <div className="dflow__nav">
                <button type="button" className="pill pill--outline" onClick={() => setStep(1)}>Back</button>
                <button type="button" className="pill pill--red pill--lg" disabled={value <= 0} onClick={() => { setStep(3); play('pop'); }}>Review <Arrow /></button>
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <div className="dflow__panel">
              <p className="legend">Your plan</p>
              <dl className="review">
                <div><dt>Cause</dt><dd>{causeObj.name}</dd></div>
                <div><dt>Frequency</dt><dd>{freq === 'once' ? 'One-time' : 'Monthly'}</dd></div>
                <div><dt>Amount</dt><dd>{pkr(value)}</dd></div>
              </dl>
              <p className="tiny">On TCF’s page, pick the same cause, frequency and amount — this site can’t pass your choices on, and it never sees your payment.</p>
              <a className="pill pill--red pill--lg pill--block" href={DONATE.officialUrl} target="_blank" rel="noopener noreferrer" onClick={() => play('pop')} data-testid="official-donate">
                Continue to TCF’s official donate page <ExtIcon />
              </a>
              <p className="tiny muted">Opens tcf.org.pk/donate in a new tab. Payment happens on TCF’s official site.</p>
              <div className="chapters">
                <p className="tiny"><b>Giving from abroad?</b> Use TCF’s official chapters:</p>
                <ul>
                  {DONATE.chapters.map((c) => <li key={c.name}><a href={c.url} target="_blank" rel="noopener noreferrer" className="link">{c.name} <ExtIcon /></a></li>)}
                </ul>
              </div>
              <button type="button" className="pill pill--outline" onClick={() => setStep(2)}>Change amount</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
