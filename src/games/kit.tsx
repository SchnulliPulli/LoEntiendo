import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Level } from '../types';
import { fx } from '../lib/fx';

export interface GameProps { level: Level; onEnd: (score: number, summary?: ReactNode) => void }

/** Countdown in Sekunden; ruft onDone einmal bei 0. `add` erlaubt Bonus-/Strafzeit. */
export function useCountdown(seconds: number, onDone: () => void) {
  const [left, setLeft] = useState(seconds);
  const done = useRef(onDone); done.current = onDone;
  useEffect(() => {
    const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (left === 0) done.current(); }, [left]);
  return { left, add: (s: number) => setLeft((l) => Math.max(0, l + s)) };
}

/** Stoppuhr (Sekunden seit Start) */
export function useStopwatch() {
  const [s, setS] = useState(0);
  useEffect(() => { const t = setInterval(() => setS((x) => x + 1), 1000); return () => clearInterval(t); }, []);
  return s;
}

export function Hud({ time, clock, score, lives, extra }: { time?: number; clock?: number; score?: number; lives?: number; extra?: ReactNode }) {
  // Punkte gewonnen → „+N“ schwebt hoch; Leben verloren → Wackler
  const ps = useRef(score), pl = useRef(lives);
  useEffect(() => {
    if (score !== undefined && ps.current !== undefined && score > ps.current) fx('star', { text: `+${score - ps.current}` });
    ps.current = score;
  }, [score]);
  useEffect(() => {
    if (lives !== undefined && pl.current !== undefined && lives < pl.current) fx('bad');
    pl.current = lives;
  }, [lives]);
  return (
    <div className="hud">
      {time !== undefined && <span className={`hud-pill ${time <= 10 ? 'warn' : ''}`}>⏱ {time}s</span>}
      {clock !== undefined && <span className="hud-pill">⏱ {Math.floor(clock / 60)}:{String(clock % 60).padStart(2, '0')}</span>}
      {score !== undefined && <span key={score} className="hud-pill bump">⭐ {score}</span>}
      {lives !== undefined && <span key={lives} className="hud-pill bump">{'❤️'.repeat(Math.max(0, lives)) || '💔'}</span>}
      {extra}
    </div>
  );
}

/** Kurzes Aufblitzen (richtig/falsch) */
export function useFlash() {
  const [f, setF] = useState<'' | 'ok' | 'bad'>('');
  const t = useRef<ReturnType<typeof setTimeout>>();
  return { flash: f, show: (k: 'ok' | 'bad', ms = 450) => { setF(k); clearTimeout(t.current); t.current = setTimeout(() => setF(''), ms); } };
}

export const pickN = <T,>(arr: T[], n: number) => arr.slice(0, n);
