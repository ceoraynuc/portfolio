// Soft, synthesized UI sounds (Web Audio). No audio files.
// On by default; a saved "off" choice is respected. Browsers only allow audio after a user
// gesture, so the AudioContext starts on the first click, tap or key press (a wheel does not count).

type Bus = { ctx: AudioContext; out: GainNode; wet: GainNode; dry: GainNode };

let bus: Bus | null = null;
let enabled = true;
const last: Record<string, number> = {};

// A gentle major-pentatonic scale (D major pentatonic), so step sounds always sound musical.
const SCALE = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];

function impulse(ctx: AudioContext, seconds = 1.6, decay = 3.2) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

function getBus(): Bus | null {
  if (bus) return bus;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const out = ctx.createGain();
    out.gain.value = 0.11; // master: keeps every sound well below -18 dBFS
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -24;
    comp.ratio.value = 4;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 5200;
    out.connect(tone).connect(comp).connect(ctx.destination);
    const dry = ctx.createGain();
    dry.gain.value = 0.85;
    const wet = ctx.createGain();
    wet.gain.value = 0.32;
    const verb = ctx.createConvolver();
    verb.buffer = impulse(ctx);
    dry.connect(out);
    wet.connect(verb).connect(out);
    bus = { ctx, out, wet, dry };
  } catch {
    bus = null;
  }
  return bus;
}

/** Call from a click / tap / key press: creates or resumes the audio context. */
export function unlockAudio() {
  if (!enabled) return;
  const b = getBus();
  if (b && b.ctx.state === 'suspended') b.ctx.resume().catch(() => {});
}

export function soundOn() {
  return enabled;
}

export function loadSoundPref() {
  try {
    enabled = localStorage.getItem('ra-sound') !== '0';
  } catch {
    enabled = true;
  }
  return enabled;
}

export function setSound(on: boolean) {
  enabled = on;
  if (on) unlockAudio();
  try {
    localStorage.setItem('ra-sound', on ? '1' : '0');
  } catch {}
}

function ready(kind: string, gap: number) {
  if (!enabled || !bus || bus.ctx.state !== 'running') return null;
  const now = performance.now();
  if (now - (last[kind] || 0) < gap) return null;
  last[kind] = now;
  return bus;
}

/** A soft plucked note: sine body + quiet triangle overtone, quick attack, exponential tail. */
function pluck(b: Bus, freq: number, gain: number, dur = 0.5, when = 0, wet = 1) {
  const { ctx } = b;
  const t = ctx.currentTime + when;
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(gain, t + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(Math.min(6000, freq * 6), t);
  lp.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.5), t + dur);
  const o1 = ctx.createOscillator();
  o1.type = 'sine';
  o1.frequency.value = freq;
  const o2 = ctx.createOscillator();
  o2.type = 'triangle';
  o2.frequency.value = freq * 2;
  const g2 = ctx.createGain();
  g2.gain.value = 0.18;
  o1.connect(lp);
  o2.connect(g2).connect(lp);
  lp.connect(env);
  env.connect(b.dry);
  const send = ctx.createGain();
  send.gain.value = wet;
  env.connect(send).connect(b.wet);
  o1.start(t); o2.start(t);
  o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
}

/** A soft air "whoosh": band-passed noise sweeping in the direction of travel. */
function whoosh(b: Bus, dir: 1 | -1, gain = 0.22, dur = 0.45) {
  const { ctx } = b;
  const t = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 0.9;
  const [f0, f1] = dir > 0 ? [380, 1600] : [1600, 380];
  bp.frequency.setValueAtTime(f0, t);
  bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(gain, t + dur * 0.4);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bp).connect(env);
  env.connect(b.dry);
  env.connect(b.wet);
  src.start(t);
  src.stop(t + dur + 0.02);
}

export const sfx = {
  /** Moving one stop: airy whoosh + a pentatonic note that rises through the page. */
  step: (i: number, dir: 1 | -1) => {
    const b = ready('step', 120);
    if (!b) return;
    whoosh(b, dir, 0.16, 0.42);
    pluck(b, SCALE[i % SCALE.length], 0.32, 0.7, 0.04, 1);
  },
  /** Small detail changes (map place). */
  tick: () => {
    const b = ready('tick', 140);
    if (!b) return;
    pluck(b, 1174.66, 0.12, 0.18, 0, 0.4);
  },
  /** Hovering a list row. */
  hover: () => {
    const b = ready('hover', 90);
    if (!b) return;
    pluck(b, 987.77, 0.06, 0.14, 0, 0.3);
  },
  /** Buttons and links. */
  click: () => {
    const b = ready('click', 80);
    if (!b) return;
    pluck(b, 659.25, 0.28, 0.22, 0, 0.5);
    pluck(b, 1318.5, 0.08, 0.12, 0, 0.3);
  },
  /** Copy: a friendly two-note chime. */
  copy: () => {
    const b = ready('copy', 300);
    if (!b) return;
    pluck(b, 659.25, 0.3, 0.6, 0, 1);
    pluck(b, 987.77, 0.3, 0.9, 0.11, 1);
  },
  /** Switching sound on. */
  on: () => {
    const b = ready('on', 200);
    if (!b) return;
    pluck(b, 440, 0.26, 0.5, 0, 1);
    pluck(b, 587.33, 0.26, 0.5, 0.08, 1);
    pluck(b, 880, 0.22, 0.8, 0.16, 1);
  },
};

// Test hook: reports the audio state (used by the automated checks).
if (typeof window !== 'undefined') {
  (window as unknown as { __raSound: () => string }).__raSound = () => (bus ? bus.ctx.state : 'none') + (enabled ? ':on' : ':off');
}
