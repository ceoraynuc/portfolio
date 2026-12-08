// Subtle synthesized UI sounds (WebAudio). Off by default; nothing loads until switched on.
let ctx: AudioContext | null = null;
let enabled = false;

export function soundOn() {
  return enabled;
}

export function setSound(on: boolean) {
  enabled = on;
  if (on && !ctx) {
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctx = new AC();
    } catch {
      ctx = null;
    }
  }
  if (on && ctx?.state === 'suspended') ctx.resume().catch(() => {});
  try {
    localStorage.setItem('ra-sound', on ? '1' : '0');
  } catch {}
}

function tone(freq: number, dur: number, gain: number, type: OscillatorType = 'sine', slide = 0) {
  if (!enabled || !ctx) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export const sfx = {
  tick: () => tone(1320, 0.05, 0.035, 'triangle'),
  scene: () => tone(520, 0.22, 0.045, 'sine', 1.5),
  click: () => tone(880, 0.09, 0.05, 'square', 0.5),
  copy: () => {
    tone(660, 0.08, 0.05, 'sine');
    setTimeout(() => tone(990, 0.12, 0.05, 'sine'), 70);
  },
};
