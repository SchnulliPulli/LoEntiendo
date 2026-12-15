import { getState } from '../store';

/** Kleine Soundeffekte per WebAudio (keine Dateien nötig) */
let ctx: AudioContext | null = null;
function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.15) {
  const c = ctx!;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + start + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + start); o.stop(c.currentTime + start + dur + 0.05);
}
function noise(start: number, dur: number, vol = 0.12) {
  const c = ctx!;
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  f.type = 'highpass'; f.frequency.value = 5000; g.gain.value = vol;
  src.buffer = buf; src.connect(f).connect(g).connect(c.destination); src.start(c.currentTime + start);
}
export function sfx(kind: 'correct' | 'wrong' | 'almost' | 'finish' | 'tap' | 'drumroll' | 'rimshot') {
  const s = getState().settings;
  if (!s.sounds || s.style === 'academic') return;
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (kind === 'correct') { tone(660, 0, 0.12, 'triangle'); tone(990, 0.09, 0.22, 'triangle'); }
    if (kind === 'almost') { tone(520, 0, 0.12, 'triangle'); tone(620, 0.1, 0.18, 'triangle'); }
    if (kind === 'wrong') { tone(220, 0, 0.18, 'square', 0.06); tone(180, 0.12, 0.25, 'square', 0.06); }
    if (kind === 'finish') [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.1, 0.3, 'triangle'));
    if (kind === 'tap') tone(880, 0, 0.05, 'sine', 0.06);
    if (kind === 'drumroll') for (let i = 0; i < 14; i++) tone(170 + (i % 2) * 15, i * 0.05, 0.06, 'triangle', 0.12);
    if (kind === 'rimshot') { tone(160, 0, 0.12, 'sine', 0.35); tone(120, 0.16, 0.14, 'sine', 0.35); noise(0.32, 0.45); }
  } catch { /* kein Audio */ }
}
