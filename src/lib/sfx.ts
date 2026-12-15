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
export function sfx(kind: 'correct' | 'wrong' | 'almost' | 'finish' | 'tap') {
  const s = getState().settings;
  if (!s.sounds || s.style === 'academic') return;
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (kind === 'correct') { tone(660, 0, 0.12, 'triangle'); tone(990, 0.09, 0.22, 'triangle'); }
    if (kind === 'almost') { tone(520, 0, 0.12, 'triangle'); tone(620, 0.1, 0.18, 'triangle'); }
    if (kind === 'wrong') { tone(220, 0, 0.18, 'square', 0.06); tone(180, 0.12, 0.25, 'square', 0.06); }
    if (kind === 'finish') [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.1, 0.3, 'triangle'));
    if (kind === 'tap') tone(880, 0, 0.05, 'sine', 0.06);
  } catch { /* kein Audio */ }
}
