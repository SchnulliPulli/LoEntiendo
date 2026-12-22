import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { fixStations } from '../lib/weg';
import { REGIONS, currentStop, levelPct, unitsOf, type UnitPlan } from '../lib/plan';
import { useProgress, useT } from '../store';
import { LEVELS, LEVEL_INFO, type Level } from '../types';

type Item =
  | { kind: 'sign'; level: Level; y: number; x: number }
  | { kind: 'unit'; u: UnitPlan; y: number; x: number; idx: number }
  | { kind: 'goal'; level: Level; y: number; x: number; done: boolean }
  | { kind: 'review'; level: Level; upto: number; y: number; x: number }
  | { kind: 'fix'; key: string; title: string; to: string; y: number; x: number };

const DECOR: Record<Level, string[]> = {
  A1: ['🌻', '🏰', '🐑', '🌳'], A2: ['🍊', '⛪', '🌞', '🎸'], B1: ['🌊', '🥘', '⛵', '🎆'],
  B2: ['🌵', '🏜️', '🌶️', '🎺'], C1: ['💃', '🌉', '🥩', '🎭'], C2: ['🌴', '☕', '⛰️', '🦋'],
};

/** Glatte Kurve durch alle Punkte (Catmull-Rom → Bézier) */
function smooth(pts: [number, number][]) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export function RoadMap({ onSelect, onChest }: { onSelect: (u: UnitPlan) => void; onChest: (level: Level) => void }) {
  const p = useProgress();
  const t = useT();
  const box = useRef<HTMLDivElement>(null);
  const here = useRef<HTMLButtonElement>(null);
  const [w, setW] = useState(360);
  useLayoutEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(() => setW(Math.min(560, el.clientWidth)));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const cur = currentStop(p);

  const { items, height, curIdx, bands } = useMemo(() => {
    const items: Item[] = [];
    const bands: { level: Level; top: number; bottom: number }[] = [];
    const fixes = fixStations(p);
    const f = w < 520 ? 0.7 : 1; // Handy: engerer Abstand → weniger Scrollen
    let y = 56, k = 0, curIdx = 0;
    const amp = w * 0.27, mid = w / 2;
    LEVELS.forEach((level, li) => {
      const bandTop = y - 52;
      items.push({ kind: 'sign', level, y, x: mid }); y += 118 * f;
      unitsOf(p, level).forEach((u, i) => {
        const x = mid + amp * Math.sin(i * 1.15 + li * 0.7 + 0.8);
        if (level === cur.level && u.unit.n === cur.unit) curIdx = items.length;
        items.push({ kind: 'unit', u, x, y, idx: k++ }); y += 104 * f;
        const fx = fixes.find((z) => z.level === level && z.unit === u.unit.n);
        if (fx) {
          items.push({ kind: 'fix', key: fx.key, title: fx.title, to: fx.to, x: mid + amp * Math.sin((i + 0.5) * 1.15 + li * 0.7 + 0.8), y: y - 18 * f });
          y += 62 * f;
        }
        if (u.unit.n % 2 === 0 && i < unitsOf(p, level).length - 1) {
          items.push({ kind: 'review', level, upto: u.unit.n, x: mid + amp * Math.sin((i + 0.5) * 1.15 + li * 0.7 + 0.8), y: y - 20 * f });
          y += 34 * f;
        }
      });
      items.push({ kind: 'goal', level, y: y + 6, x: mid, done: levelPct(p, level) >= 0.999 }); y += 150 * f;
      bands.push({ level, top: bandTop, bottom: y - 34 });
    });
    return { items, height: y - 40, curIdx, bands };
  }, [p, w, cur.level, cur.unit]);

  // Nur sichtbare Elemente rendern (Virtualisierung): schnelleres Laden und flüssigeres Scrollen
  const [range, setRange] = useState<[number, number]>([-1e9, 1e9]);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const el = box.current; if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const lo = window.scrollY - top - 500, hi = window.scrollY - top + window.innerHeight + 500;
      setRange((r) => (Math.abs(r[0] - lo) < 160 && Math.abs(r[1] - hi) < 160 ? r : [lo, hi]));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const curY = items[curIdx]?.y ?? 0;
  const curYRef = useRef(curY); curYRef.current = curY; // Breite wird erst nach dem ersten Bild gemessen → Position ändert sich noch
  // Klick auf die „Du bist hier“-Karte: weich zur aktuellen Stelle springen
  useEffect(() => {
    const jump = () => {
      const el = box.current; if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ left: 0, top: Math.max(0, top + curY - window.innerHeight / 2), behavior: 'smooth' });
    };
    window.addEventListener('loentiendo:jump-current', jump);
    return () => window.removeEventListener('loentiendo:jump-current', jump);
  }, [curY]);
  useEffect(() => {
    const go = () => {
      const el = box.current; if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ left: 0, top: Math.max(0, top + curYRef.current - window.innerHeight / 2), behavior: 'instant' as ScrollBehavior });
    };
    go();
    const ids = [60, 250, 700].map((ms) => window.setTimeout(go, ms));
    const stop = () => ids.forEach(clearTimeout);
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    return () => { stop(); window.removeEventListener('wheel', stop); window.removeEventListener('touchstart', stop); };
  }, []);

  const pts = items.map((i) => [i.x, i.y] as [number, number]);
  const road = smooth(pts);
  const done = smooth(pts.slice(0, curIdx + 1));
  const curRank = LEVELS.indexOf(cur.level);

  return (
    <div className="roadmap" ref={box} style={{ height }}>
      {bands.filter((b) => b.bottom > range[0] && b.top < range[1]).map((b) => (
        <div key={`b${b.level}`} className={`rm-band ${LEVELS.indexOf(b.level) > curRank ? 'ahead' : ''}`} style={{ top: b.top, height: b.bottom - b.top, ['--rc' as string]: REGIONS[b.level].color }} aria-hidden>
          {DECOR[b.level].flatMap((d, k) => [0, 1].map((j) => (
            <span key={`${k}${j}`} className="rm-float" style={{ top: `${((k * 2 + j) * 13 + 9) % 92}%`, left: j ? `${86 - (k % 3) * 4}%` : `${3 + (k % 3) * 4}%`, animationDelay: `${(k * 0.7 + j * 1.3) % 4}s`, fontSize: `${1.3 + ((k + j) % 3) * 0.35}rem` }}>{d}</span>
          )))}
        </div>
      ))}
      <svg width={w} height={height} className="road-svg" aria-hidden>
        <defs>
          <linearGradient id="rm-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={height}>
            {bands.map((b) => <stop key={b.level} offset={`${Math.round(((b.top + b.bottom) / 2 / height) * 100)}%`} stopColor={REGIONS[b.level].color} />)}
          </linearGradient>
        </defs>
        <path d={road} className="road-edge" />
        <path d={road} className="road-base" />
        <path d={road} className="road-mid" />
        <path d={done} className="road-done" stroke="url(#rm-grad)" />
        <path d={done} className="road-glow" />
      </svg>
      {items.map((it, i) => {
        if (i !== curIdx && (it.y < range[0] || it.y > range[1])) return null;
        if (it.kind === 'sign') {
          const r = REGIONS[it.level];
          const lp = Math.round(levelPct(p, it.level) * 100);
          return (
            <div key={`s${it.level}`} className={`rm-sign ${LEVELS.indexOf(it.level) < curRank ? 'past' : ''}`} style={{ top: it.y - 44, ['--rc' as string]: r.color }}>
              <span className="rm-sign-ico">{r.icon}</span>
              <span><b>{it.level} · {r.place}</b><small>{t(LEVEL_INFO[it.level].name)} · {lp}%</small></span>
            </div>
          );
        }
        if (it.kind === 'goal') {
          const claimed = !!p.chests[`lvl-${it.level}`];
          return (
            <button key={`g${it.level}`} type="button" className={`rm-goal ${it.done ? 'done' : ''} ${claimed ? 'claimed' : ''}`} style={{ top: it.y - 34, left: it.x - 34 }} onClick={() => it.done && !claimed && onChest(it.level)} disabled={!it.done || claimed}
              title={it.done ? (claimed ? t('Truhe geöffnet') : t('Truhe öffnen!')) : t('Schließe alle Einheiten ab')}>
              <span>{claimed ? '🏆' : '🎁'}</span><small>{it.level} {t('geschafft')}</small>
            </button>
          );
        }
        if (it.kind === 'fix') {
          const lf = it.x < w / 2;
          return (
            <div key={`f${it.key}`}>
              <Link to={it.to} className="rm-fix" style={{ top: it.y - 20, left: it.x - 20 }} title={t('Förder-Lektion')} aria-label={`${t('Förder-Lektion')}: ${it.title}`}>🩹</Link>
              <span className={`rm-label rm-fixlabel ${lf ? 'r' : 'l'}`} style={{ top: it.y - 14, ...(lf ? { left: it.x + 28 } : { right: w - it.x + 28 }) }}><b>{t('Förder-Lektion')}</b><small>{it.title}</small></span>
            </div>
          );
        }
        if (it.kind === 'review') {
          return (
            <Link key={`r${it.level}${it.upto}`} to={`/wiederholen?level=${it.level}&upto=${it.upto}`} className="rm-review" style={{ top: it.y - 17, left: it.x - 17 }} title={t('Wiederholen')} aria-label={`${t('Wiederholen')} ${it.level} ${t('Einheit')} 1–${it.upto}`}>♻️</Link>
          );
        }
        const { u } = it;
        const isCur = i === curIdx;
        const left = it.x < w / 2;
        const deco = DECOR[u.level][it.idx % 4];
        return (
          <div key={u.id}>
            {it.idx % 2 === 0 && <span className="rm-deco" style={{ top: it.y + 30, left: left ? w - 46 : 14 }}>{deco}</span>}
            <button ref={isCur ? here : undefined} type="button" onClick={() => onSelect(u)}
              className={`rm-node ${u.complete ? 'done' : ''} ${isCur ? 'cur' : ''} ${u.pct > 0 && !u.complete ? 'started' : ''}`}
              style={{ top: it.y - (isCur ? 36 : 29), left: it.x - (isCur ? 36 : 29), ['--pct' as string]: `${Math.round(u.pct * 100)}%`, ['--rc' as string]: REGIONS[u.level].color }}
              aria-label={`${u.level} ${t('Einheit')} ${u.unit.n}: ${u.unit.title}`}>
              <span className="rm-in">{u.complete ? '✓' : u.unit.n}</span>
              {u.complete && <span className="rm-stars" aria-hidden>★★★</span>}
              {isCur && <><span className="rm-spark s1" aria-hidden>✨</span><span className="rm-spark s2" aria-hidden>✦</span></>}
              {u.complete && !p.chests[u.id] && <span className="rm-chest" title={t('Truhe öffnen!')}>🎁</span>}
            </button>
            <span className={`rm-label ${left ? 'r' : 'l'}${isCur ? ' cur' : ''}`} style={{ top: it.y - (isCur ? 30 : 18), ...(left ? { left: it.x + (isCur ? 58 : 42) } : { right: w - it.x + (isCur ? 58 : 42) }), maxWidth: left ? w - it.x - (isCur ? 66 : 50) : it.x - (isCur ? 66 : 50) }}>
              {isCur && <span className="rm-here">📍 {t('Du bist hier')}</span>}
              <b>{t(u.unit.title)}</b><small>{u.done}/{u.total} · {Math.round(u.pct * 100)}%</small>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Kompakter Weg fürs Dashboard: Einheiten des aktuellen Niveaus als Straße */
export function MiniRoad() {
  const p = useProgress();
  const t = useT();
  const cur = currentStop(p);
  const us = unitsOf(p, cur.level);
  const r = REGIONS[cur.level];
  const pct = Math.round(levelPct(p, cur.level) * 100);
  const ci = Math.max(0, us.findIndex((u) => u.unit.n === cur.unit));
  const next = LEVELS[LEVELS.indexOf(cur.level) + 1];
  const left = us.filter((u) => !u.complete).length;
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => { const el = scroller.current?.querySelector('.mr-dot.cur') as HTMLElement | null; const sc = scroller.current; if (el && sc) sc.scrollLeft = el.offsetLeft - sc.clientWidth / 2 + el.offsetWidth / 2; }, []);
  if (!us.length) return null;
  return (
    <Link to="/lernpfad" className="card miniroad" style={{ ['--rc' as string]: r.color }}>
      <div className="mr-head"><span className="mr-ico">{r.icon}</span>
        <span><b>{cur.level} · {r.place}</b><small>{t('Einheit {n} von {m}', { n: cur.unit, m: us.length })} · {t(us[ci]?.unit.title ?? "")}</small></span>
        <span className="mr-pct">{pct}%</span></div>
      <div className="mr-track" ref={scroller}>
        <div className="mr-line"><span style={{ width: `${(ci / Math.max(1, us.length - 1)) * 100}%` }} /></div>
        {us.map((u, i) => (
          <span key={u.id} className={`mr-dot ${u.complete ? 'done' : ''} ${i === ci ? 'cur' : ''}`}>{i === ci ? '📍' : u.complete ? '✓' : u.unit.n}</span>
        ))}
        <span className="mr-dot goal">{next ? '🏁' : '🏆'}</span>
      </div>
      <small className="muted">{left ? t('Noch {n} Einheiten bis {l}', { n: left, l: next ?? t('zum Ziel') }) : t('Niveau geschafft! Weiter zu {l}', { l: next ?? 'C2+' })} · {t('Zur Karte')} ›</small>
    </Link>
  );
}
