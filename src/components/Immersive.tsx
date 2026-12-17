import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fsSupported, isFullscreen, toggleFullscreen, type ImmTheme } from '../lib/immersive';
import { useT } from '../store';

const EMOJI: Record<ImmTheme, string[]> = {
  grammar: ['✏️', '📖', '🧩', '💡', '✨', '🔤'],
  vocab: ['🃏', '🍊', '🌮', '🧠', '⭐', '🎈'],
  verbs: ['🔁', '⚡', '🔥', '🎯', '🧩', '✨'],
  game: ['🎮', '🕹️', '🏆', '⭐', '🎲', '🎉'],
  listen: ['🎧', '🎵', '🔊', '🎶', '👂', '✨'],
  read: ['📰', '📚', '🔖', '☕', '🗺️', '✨'],
  speak: ['🎤', '💬', '🗣️', '🎶', '⭐', '✨'],
  general: ['⭐', '🌟', '🐾', '🌮', '🎈', '✨'],
};

/** Weich schwebende Emojis hinter den Aufgaben (nur im „verspielten“ Stil) */
export function ImmersiveBg({ theme }: { theme: ImmTheme }) {
  const items = useMemo(() => Array.from({ length: 14 }, (_, i) => {
    const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
    const set = EMOJI[theme];
    return { e: set[i % set.length], x: `${Math.round(r(1) * 92)}%`, s: `${(1.3 + r(2) * 1.7).toFixed(2)}rem`, d: `${(16 + r(3) * 18).toFixed(1)}s`, dl: `-${(r(4) * 30).toFixed(1)}s` };
  }), [theme]);
  return (
    <div className="imm-bg" aria-hidden>
      {items.map((it, i) => <span key={i} style={{ ['--x' as string]: it.x, ['--s' as string]: it.s, ['--d' as string]: it.d, ['--dl' as string]: it.dl }}>{it.e}</span>)}
    </div>
  );
}

/** Schwebende Leiste: Schließen und Vollbild */
export function ImmersiveBar() {
  const nav = useNavigate();
  const t = useT();
  const [fs, setFs] = useState(isFullscreen());
  useEffect(() => { const f = () => setFs(isFullscreen()); document.addEventListener('fullscreenchange', f); return () => document.removeEventListener('fullscreenchange', f); }, []);
  const close = () => ((window.history.state?.idx ?? 0) > 0 ? nav(-1) : nav('/'));
  return (
    <div className="imm-bar">
      <button type="button" className="imm-btn" onClick={close} aria-label={t('Schließen')} title={t('Schließen')}>✕</button>
      {fsSupported() && <button type="button" className="imm-btn" onClick={toggleFullscreen} aria-label={fs ? t('Vollbild beenden') : t('Vollbild')} title={fs ? t('Vollbild beenden') : t('Vollbild')}>{fs ? '🗗' : '⛶'}</button>}
    </div>
  );
}
