import { createPortal } from 'react-dom';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Level } from '../types';
import { fx } from '../lib/fx';
import { tr } from '../lib/i18n';
import { GRAMMAR, grammarById } from '../content/grammar';
import { GrammarBody } from '../components/GrammarBody';

export interface GameProps { level: Level; onEnd: (score: number, summary?: ReactNode) => void }

/** Countdown in Sekunden; ruft onDone einmal bei 0. `add` erlaubt Bonus-/Strafzeit. */
export function useCountdown(seconds: number, onDone: () => void, paused = false) {
  const [left, setLeft] = useState(seconds);
  const done = useRef(onDone); done.current = onDone;
  const pz = useRef(paused); pz.current = paused;
  useEffect(() => {
    const t = setInterval(() => { if (!pz.current) setLeft((l) => Math.max(0, l - 1)); }, 1000);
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
  const pl = useRef(lives);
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

/** Passenden Grammatikausschnitt (aufklappbar) finden: per ID oder per Stichwort im Titel */
export function GrammarDrop({ ids, q }: { ids?: string[]; q?: string }) {
  const STOP = new Set(['und', 'oder', 'der', 'die', 'das', 'mit', 'für', 'von', 'zum', 'zur', 'ein', 'eine', 'den', 'dem', 'des', 'nicht', 'wie', 'was', 'wann', 'bei', 'auf', 'aus', 'nach', 'vor', 'über', 'sich', 'ist', 'sind']);
  const words = (x: string) => x.toLowerCase().split(/[^a-zäöüßáéíóúñ0-9]+/).filter((w) => w.length > 3 && !STOP.has(w));
  // Nur exakte ID-Treffer oder ganze Wörter im Titel (kein Teilstring: „der“ steckte sonst in „poder“)
  const g = (ids ?? []).map(grammarById).find(Boolean)
    ?? (q ? GRAMMAR.find((x) => { const tw = new Set(words(`${x.title} ${x.id}`)); return words(q).some((w) => tw.has(w)); }) : undefined);
  if (!g) return null;
  return (
    <details className="cor-gram">
      <summary>📖 {tr('Grammatik dazu')}: {g.title}</summary>
      <p className="muted small">{g.summary}</p>
      <GrammarBody sections={g.sections.slice(0, 2)} compact />
    </details>
  );
}

export interface GramRef { ids?: string[]; q?: string }

/** Korrektur-Popup bei falscher Antwort: Zeit pausiert, bis bestätigt wird */
export function useCorrection() {
  const [msg, setMsg] = useState<{ m: ReactNode; g?: GramRef } | null>(null);
  const node = msg ? createPortal(
    <div className="cor-scrim" role="alertdialog" aria-live="assertive">
      <div className="cor-box">
        <span className="cor-ico" aria-hidden>✗</span>
        <p className="cor-t">{tr('Richtig wäre:')}</p>
        <p className="cor-m">{msg.m}</p>
        {msg.g && <GrammarDrop {...msg.g} />}
        <button type="button" className="btn primary" autoFocus onClick={() => setMsg(null)}>{tr('Weiter')}</button>
        <small className="muted">{tr('Zeit pausiert')}</small>
      </div>
    </div>, document.body
  ) : null;
  return { paused: msg !== null, show: (m: ReactNode, g?: GramRef) => setMsg({ m, g }), node };
}
