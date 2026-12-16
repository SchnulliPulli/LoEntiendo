import { useEffect } from 'react';
import { dismiss, useCelebrations } from '../lib/celebrate';
import { useT } from '../store';

const COLORS = ['#ff4d4f', '#ffc53d', '#36cfc9', '#597ef7', '#9254de', '#73d13d'];

function Confetti() {
  return (
    <div className="confetti" aria-hidden>
      {Array.from({ length: 26 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 100}%`, background: COLORS[i % COLORS.length], animationDelay: `${(i % 9) * 0.07}s`, animationDuration: `${1.4 + (i % 5) * 0.25}s` }} />
      ))}
    </div>
  );
}

/** Zeigt Feier-Karten (Stufe, Tagesziel, Serie, Erfolg) nacheinander als Toast. */
export function Celebrations() {
  const list = useCelebrations();
  const t = useT();
  const c = list[0];
  useEffect(() => {
    if (!c) return;
    const tm = setTimeout(() => dismiss(c.id), c.kind === 'achievement' ? 3800 : 4500);
    return () => clearTimeout(tm);
  }, [c]);
  if (!c) return null;
  const big = c.kind === 'level' || c.kind === 'goal';
  return (
    <div className="cele-wrap" role="status" aria-live="polite">
      {big && <Confetti />}
      <button className={`cele ${c.kind}`} onClick={() => dismiss(c.id)} key={c.id}>
        <span className="cele-ico">{c.icon}</span>
        <span><b>{c.kind === 'achievement' ? `${t('Erfolg')}: ` : ''}{c.title}</b><small>{c.text}</small></span>
        {list.length > 1 && <em>+{list.length - 1}</em>}
      </button>
    </div>
  );
}
