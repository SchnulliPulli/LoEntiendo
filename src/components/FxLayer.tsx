import { useEffect, useState } from 'react';
import type { FxDetail } from '../lib/fx';
import { useProgress } from '../store';

interface Item { id: number; kind: FxDetail['kind']; x: number; y: number; text?: string; parts: { e: string; dx: number; dy: number; r: number; d: number; s: number }[] }
const SETS: Record<FxDetail['kind'], { e: string[]; n: number; dist: number; up?: boolean }> = {
  ok: { e: ['✨', '⭐', '💚', '🎉'], n: 14, dist: 120 },
  combo: { e: ['🔥', '✨', '⚡', '🔥'], n: 20, dist: 160 },
  bad: { e: ['💨', '💥', '💫'], n: 5, dist: 60 },
  star: { e: ['⭐'], n: 0, dist: 0 },
  win: { e: ['🎉', '🏆', '⭐', '🎊', '✨', '🌟'], n: 36, dist: 300 },
};
let seq = 0;

/** Zeigt Partikel-Explosionen, schwebende „+N“ und kurzes Aufleuchten am Bildschirmrand. */
export function FxLayer() {
  const { settings } = useProgress();
  const [items, setItems] = useState<Item[]>([]);
  const on = settings.style === 'playful' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (!on) return;
    const h = (ev: Event) => {
      const d = (ev as CustomEvent<FxDetail>).detail;
      const set = SETS[d.kind];
      const id = ++seq;
      const parts = Array.from({ length: set.n }, (_, i) => {
        const a = (i / set.n) * Math.PI * 2 + Math.random() * 0.6;
        const dist = set.dist * (0.55 + Math.random() * 0.6);
        const win = d.kind === 'win';
        return { e: set.e[i % set.e.length], dx: Math.cos(a) * dist, dy: win ? -Math.abs(Math.sin(a)) * dist * 1.1 - 40 : Math.sin(a) * dist - (d.kind === 'bad' ? -30 : 24), r: (Math.random() - 0.5) * 540, d: 0.7 + Math.random() * 0.5, s: 0.8 + Math.random() * 0.7 };
      });
      setItems((l) => [...l.slice(-5), { id, kind: d.kind, x: d.x ?? innerWidth / 2, y: d.y ?? innerHeight / 3, text: d.text, parts }]);
      window.setTimeout(() => setItems((l) => l.filter((x) => x.id !== id)), 1500);
    };
    window.addEventListener('fx', h);
    return () => window.removeEventListener('fx', h);
  }, [on]);
  if (!on || !items.length) return null;
  return (
    <div className="fx-layer" aria-hidden>
      {items.map((it) => (
        <div key={it.id} className={`fx fx-${it.kind}`} style={{ ['--x' as string]: `${it.x}px`, ['--y' as string]: `${it.y}px` }}>
          {(it.kind === 'ok' || it.kind === 'combo' || it.kind === 'bad' || it.kind === 'win') && <i className="fx-flash" />}
          {it.parts.map((p, i) => <span key={i} className="fx-p" style={{ ['--dx' as string]: `${p.dx}px`, ['--dy' as string]: `${p.dy}px`, ['--r' as string]: `${p.r}deg`, ['--d' as string]: `${p.d}s`, ['--s' as string]: p.s }}>{p.e}</span>)}
          {(it.kind === 'star' || it.kind === 'combo') && <b className="fx-text">{it.text ?? (it.kind === 'combo' ? '🔥' : '+1 ⭐')}</b>}
        </div>
      ))}
    </div>
  );
}
