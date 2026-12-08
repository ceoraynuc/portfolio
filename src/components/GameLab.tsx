'use client';

import { useEffect, useRef, useState } from 'react';
import { live, emit, subscribe } from '@/lib/store';

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function GameLab() {
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'nogl' | 'error'>('idle');
  const game = useRef<{ play: () => void; destroy: () => void } | null>(null);
  const loading = useRef<Promise<unknown> | null>(null);

  const load = () => {
    if (loading.current) return loading.current;
    if (!hasWebGL()) {
      setState('nogl');
      return Promise.resolve(null);
    }
    setState('loading');
    const lite = window.matchMedia('(max-width: 760px)').matches || ((navigator as { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
    loading.current = import('@/lib/game-demo.js')
      .then((m) => {
        game.current = m.initGame({ root: root.current, lite });
        setState(game.current ? 'ready' : 'nogl');
        return game.current;
      })
      .catch(() => setState('error'));
    return loading.current;
  };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // Load when the lab scene becomes visible.
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && getComputedStyle(el.closest('.scene') as Element).visibility !== 'hidden') load();
    });
    io.observe(el);
    const mo = new MutationObserver(() => {
      const p = el.classList.contains('is-playing');
      if (p !== live.playing) {
        live.playing = p;
        emit();
      }
    });
    mo.observe(el, { attributes: true, attributeFilter: ['class'] });
    const onScene = () => {
      if (live.scene === 'lab') load();
    };
    const unsub = subscribe(onScene);
    return () => {
      io.disconnect();
      mo.disconnect();
      unsub();
      game.current?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = async () => {
    if (state === 'ready') return; // the game binds its own click handler
    const g = (await load()) as { play: () => void } | null;
    if (g) g.play();
  };

  return (
    <div className="lab">
      <div className="lab__copy">
        <p className="eyebrow eyebrow--lemon">Game lab</p>
        <h2 id="lab-h" className="h-l">I build <em className="serif">worlds.</em></h2>
        <article className="cheese">
          <img src="/img/cheese-escape-icon.webp" width={72} height={72} alt="The Great Cheese Escape icon" />
          <div>
            <h3>The Great Cheese Escape</h3>
            <ul className="tags tags--dark">
              <li>Unity 6</li><li>C#</li><li>URP</li><li>NavMesh AI</li>
            </ul>
          </div>
          <a className="pill pill--lemon" href="/downloads/the-great-cheese-escape.apk" download>
            Download APK <small>44 MB</small>
          </a>
        </article>
        <p className="lab__note">Android · 64-bit</p>
      </div>

      <div ref={root} className="arena" aria-label="Orb Runner, playable Three.js demo">
        <div className="arena__hud arena__hud--tr" aria-live="polite">
          <small>Orbs · Lives</small>
          <span><span className="arena__score">0</span>/<span className="arena__total">8</span> · <span className="arena__lives">3</span></span>
        </div>
        <div className="arena__hud arena__hud--br" aria-hidden="true">
          <small>Time</small>
          <span className="arena__time">0.0s</span>
        </div>
        <canvas className="arena__canvas" tabIndex={0} aria-label="Orb Runner game canvas" />
        <div className="arena__touch">
          <button type="button" className="arena__jump" aria-label="Jump">Jump</button>
        </div>
        <div className="arena__overlay">
          <div className="arena__panel">
            <p className="arena__title">Orb Runner</p>
            <p className="arena__msg">
              {state === 'nogl' ? 'Needs WebGL.' : state === 'error' ? 'Could not load. Refresh to retry.' : 'Grab 8 orbs. Dodge the drone.'}
            </p>
            <button type="button" className="pill pill--lemon arena__start" onClick={start} disabled={state === 'nogl'}>
              <span>{state === 'loading' ? 'Loading…' : 'Play demo'}</span>
            </button>
            <p className="arena__keys">WASD / arrows · Space jump · Esc pause</p>
          </div>
        </div>
      </div>
    </div>
  );
}
