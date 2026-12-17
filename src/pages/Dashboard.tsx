import { useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { BuddyBubble, JokeBubble } from '../components/Buddy';
import { buddyLine, greetLine } from '../lib/buddy';
import { Quests, WeekStrip } from '../components/Quests';
import { Ring } from '../components/Ring';
import { levelPct } from '../lib/plan';
import { StorageNote } from '../components/StorageNote';
import { tr } from '../lib/i18n';
import { gameOfDay } from '../games';
import { isDue } from '../lib/srs';
import { nextUp } from '../lib/nextUp';
import { todayKey } from '../lib/xp';
import { actions, useLevel, useProgress, useT } from '../store';
import { LEVELS, LEVEL_INFO } from '../types';

function greeting() {
  const h = new Date().getHours();
  return h < 6 ? tr('Noch wach?') : h < 12 ? '¡Buenos días!' : h < 19 ? '¡Buenas tardes!' : '¡Buenas noches!';
}

export default function Dashboard() {
  const p = useProgress();
  const t = useT();
  const level = useLevel();
  const hasLevel = !!p.settings.courseLevel;
  const due = Object.values(p.cards).filter(isDue).length;
  const today = p.dayXp[todayKey()] ?? 0;
  const goalPct = today / p.settings.dailyGoalXp;
  const nx = nextUp(p);
  const atRisk = p.streak > 0 && today === 0;
  const game = gameOfDay();
  const playful = p.settings.style === 'playful';
  const [n, setN] = useState(0);
  const [joking, setJoking] = useState(false);
  const line = useMemo(() => (n > 0 ? buddyLine('facts') : goalPct >= 1 ? buddyLine('goal') : atRisk ? buddyLine('risk') : greetLine(p.settings.learnerName)), [n, goalPct >= 1, atRisk]);
  const openMistakes = Object.values(p.mistakes).filter((m) => !m.healed).length;
  const quick = [
    { to: '/vokabeltrainer', icon: '🃏', label: t('Vokabeln'), sub: due ? t('{n} fällig', { n: due }) : t('alles erledigt'), hot: due > 0 },
    { to: `/spiele/${game.id}`, icon: game.icon, label: game.title, sub: t('Spiel des Tages') },
    { to: '/wiederholen', icon: '♻️', label: t('Wiederholen'), sub: t('Alles Gelernte auffrischen') },
    { to: '/verbentrainer', icon: '🔁', label: t('Verben'), sub: t('Konjugation') },
    openMistakes > 0
      ? { to: '/fehler', icon: '🩹', label: t('Fehlertraining'), sub: t('{n} offen', { n: openMistakes }), hot: true }
      : { to: '/mix', icon: '🎲', label: t('Zufallstraining'), sub: t('Endlos aus allen Pools') },
  ];
  return (
    <div className="dash">
      <div className="page-head">
        <h1 className="greet">{playful ? greeting() : t('Übersicht')}</h1>
        <Link className="chip level-chip" to="/einstellungen" title={t('Mein Kurs-Niveau')}>{p.settings.courseName || `${t('Kurs')} ${level}`}{p.settings.courseUnit ? ` · ${t('E')}${p.settings.courseUnit}` : ''}</Link>
      </div>

      {playful && (joking ? <JokeBubble onClose={() => setJoking(false)} /> : <BuddyBubble line={line} mood={atRisk ? 'think' : n > 0 ? 'wow' : 'happy'} size={84} compact><button type="button" className="b-btn" onClick={() => setN(n + 1)}>💡</button>{p.settings.jokes !== 'off' && <button type="button" className="b-btn" onClick={() => setJoking(true)} aria-label={t('Witz')}>😂</button>}<Link className="b-btn" to="/lernpartner" aria-label={t('Gespräch')}>💬</Link></BuddyBubble>)}

      {!hasLevel ? (
        <div className="card hero">
          <h2>{t('In welchem Spanischkurs bist du?')}</h2>
          <p>{t('Wähle dein Kurs-Niveau – die App zeigt dir dann passende Inhalte.')}</p>
          <div className="tabs lvlpick">{LEVELS.map((l) => <button key={l} onClick={() => actions.setSettings({ courseLevel: l })}>{l}</button>)}</div>
          <p><Link className="hero-link" to="/einstufung">{t('Unsicher? Einstufungstest →')}</Link></p>
        </div>
      ) : (
        <Link to={nx.to} className="card hero cta">
          <span className="cta-ico">{nx.icon}</span>
          <span className="cta-body"><small>{atRisk ? t('🔥 Rette deine {n}-Tage-Serie', { n: p.streak }) : t('Weiter lernen')}</small><b>{t(nx.title)}</b><small>{t(nx.sub)}</small></span>
          <span className="cta-go">▶</span>
        </Link>
      )}

      <div className="card statstrip">
        <div className="ss goal"><Ring pct={goalPct} size={54}><b>{Math.min(100, Math.round(goalPct * 100))}%</b></Ring><span><b>{today}/{p.settings.dailyGoalXp}</b><small>{t('XP heute')}</small></span></div>
        <div className="ss"><span className="ss-big">🔥 {p.streak}</span><small>{t('Serie')}{p.freezes > 0 ? ` · 🧊${p.freezes}` : ''}</small></div>
        <div className="ss"><span className="ss-big">🃏 {due}</span><small>{t('fällig')}</small></div>
      </div>

      {hasLevel && <Link to="/lernpfad" className="dash-road"><span>{LEVEL_INFO[level].name ? '🗺️' : ''}</span><span className="dr-body"><b>{level} · {t('Zur Karte')}</b><span className="meter"><span style={{ width: `${Math.round(levelPct(p, level) * 100)}%` }} /></span></span><span className="dr-go">›</span></Link>}

      <SortableQuick quick={quick} order={p.settings.quickOrder} />

      <details className="fold">
        <summary>🎯 {t('Tagesaufgaben & Woche')}</summary>
        <WeekStrip p={p} />
        <Quests p={p} />
      </details>
      <StorageNote xp={p.xp} />
    </div>
  );
}

type Q = { to: string; icon: ReactNode; label: string; sub: string; hot?: boolean };
/** Dashboard-Kacheln: per „Anordnen“ lassen sie sich per Drag & Drop umsortieren (Reihenfolge wird gespeichert) */
function SortableQuick({ quick, order }: { quick: Q[]; order?: string[] }) {
  const t = useT();
  const [edit, setEdit] = useState(false);
  const sorted = useMemo(() => {
    const idx = (to: string) => { const i = (order ?? []).indexOf(to); return i < 0 ? 999 : i; };
    return [...quick].sort((a, b) => idx(a.to) - idx(b.to));
  }, [quick, order]);
  const [live, setLive] = useState<string[] | null>(null);
  const ids = live ?? sorted.map((q) => q.to);
  const list = ids.map((to) => quick.find((q) => q.to === to)).filter(Boolean) as Q[];
  const grid = useRef<HTMLDivElement>(null);
  const g = useRef<{ to: string; id: number } | null>(null);
  const [ghost, setGhost] = useState<{ to: string; x: number; y: number; w: number; h: number; ox: number; oy: number } | null>(null);
  const down = (e: React.PointerEvent<HTMLElement>, to: string) => {
    if (!edit) return;
    const r = e.currentTarget.getBoundingClientRect();
    g.current = { to, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
    setGhost({ to, x: r.left, y: r.top, w: r.width, h: r.height, ox: e.clientX - r.left, oy: e.clientY - r.top });
    setLive(ids);
  };
  const move = (e: React.PointerEvent<HTMLElement>) => {
    const s = g.current; if (!s || !ghost) return;
    setGhost({ ...ghost, x: e.clientX - ghost.ox, y: e.clientY - ghost.oy });
    const kids = Array.from(grid.current?.querySelectorAll<HTMLElement>('[data-to]') ?? []);
    const hit = kids.find((k) => { if (k.dataset.to === s.to) return false; const b = k.getBoundingClientRect(); return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom; });
    if (hit) {
      const cur = live ?? ids; const from = cur.indexOf(s.to), to = cur.indexOf(hit.dataset.to!);
      const n = [...cur]; n.splice(from, 1); n.splice(to, 0, s.to);
      setLive(n);
    }
  };
  const up = () => { if (!g.current) return; g.current = null; setGhost(null); if (live) actions.setSettings({ quickOrder: live }); setLive(null); };
  const gh = ghost ? list.find((q) => q.to === ghost.to) : null;
  return (
    <div className="quick-wrap">
      <div className="quick-head"><button type="button" className={`chip${edit ? ' on' : ''}`} onClick={() => setEdit(!edit)}>{edit ? t('✓ Fertig') : t('↕ Anordnen')}</button>
        {edit && <button type="button" className="chip" onClick={() => actions.setSettings({ quickOrder: [] })}>{t('Zurücksetzen')}</button>}</div>
      <div className={`quick${edit ? ' editing' : ''}`} ref={grid}>
        {list.map((q) => (
          <Link key={q.to} to={q.to} data-to={q.to} className={`hub-tile${ghost?.to === q.to ? ' ghosted' : ''}`}
            onClick={(e) => { if (edit) e.preventDefault(); }} draggable={false}
            onPointerDown={(e) => down(e, q.to)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <span className="ht-ico">{q.icon}</span>
            <span className="ht-body"><b>{q.label}</b><small className={q.hot ? 'hot' : ''}>{q.sub}</small></span>
            {edit && <span className="ht-grip" aria-hidden>⠿</span>}
          </Link>
        ))}
      </div>
      {ghost && gh && createPortal(<div className="hub-tile drag-tile" style={{ left: ghost.x, top: ghost.y, width: ghost.w, height: ghost.h }}><span className="ht-ico">{gh.icon}</span><span className="ht-body"><b>{gh.label}</b></span></div>, document.body)}
    </div>
  );
}
