import { dueIds } from '../lib/twins';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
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
import { nextUp } from '../lib/nextUp';
import { todayKey } from '../lib/xp';
import { actions, useLevel, useProgress, useT } from '../store';
import { NAV_GROUPS } from '../components/nav';
import { LEVELS } from '../types';
import { MasteryPanel } from '../components/MasteryPanel';
import { dailyPlan } from '../lib/weg';
import { ROUND_MINS, loadRound, planRound, roundDone, roundMinOf, roundMinutes, segInfo } from '../lib/runde';

function greeting() {
  const h = new Date().getHours();
  return h < 6 ? tr('Noch wach?') : h < 12 ? '¡Buenos días!' : h < 19 ? '¡Buenas tardes!' : '¡Buenas noches!';
}

const DEFAULT_LAYOUT = ['lola', 'next', 'stats', 't:/vokabeltrainer', 'gotd', 't:/wiederholen', 't:/verbentrainer', 'plan', 'mastery', 't:/mix', 't:/fehler', 't:/aufwaermen', 't:/lernpartner', 'road', 'quests'];
/** Breite auf dem PC (12-Spalten-Raster): halb = 6 Spalten; „desk“ = nur auf großen Bildschirmen (Handy bleibt ohne Scrollen) */
const HALF = new Set(['lola', 'next', 'plan', 'mastery']);
const DESK = new Set(['plan', 'mastery', 'road', 't:/aufwaermen', 't:/lernpartner']);

export default function Dashboard() {
  const p = useProgress();
  const t = useT();
  const level = useLevel();
  const hasLevel = !!p.settings.courseLevel;
  const due = dueIds(p).length;
  const today = p.dayXp[todayKey()] ?? 0;
  const goalPct = today / p.settings.dailyGoalXp;
  const nx = nextUp(p);
  const mins = roundMinOf(p);
  const round = useMemo(loadRound, []);
  const doneRound = roundDone(round);
  const running = !!round && !doneRound;
  const segs = useMemo(() => round?.segs ?? planRound(p, mins), [round, p, mins]);
  const atRisk = p.streak > 0 && today === 0;
  const game = gameOfDay();
  const playful = p.settings.style === 'playful';
  const [n, setN] = useState(0);
  const [joking, setJoking] = useState(false);
  const line = useMemo(() => (n > 0 ? buddyLine('facts') : goalPct >= 1 ? buddyLine('goal') : atRisk ? buddyLine('risk') : greetLine(p.settings.learnerName)), [n, goalPct >= 1, atRisk]);
  const openMistakes = Object.values(p.mistakes).filter((m) => !m.healed).length;

  type Widget = { id: string; icon: ReactNode; label: string; wide?: boolean; render: () => ReactNode };
  const tile = (to: string, icon: ReactNode, label: string, sub?: string, hot?: boolean) => (
    <Link to={to} className="hub-tile" draggable={false}>
      <span className="ht-ico">{icon}</span>
      <span className="ht-body"><b>{label}</b>{sub && <small className={hot ? 'hot' : ''}>{sub}</small>}</span>
    </Link>
  );
  const registry = useMemo(() => {
    const w: Widget[] = [
      { id: 'lola', icon: '🐱', label: t('Lola'), wide: true, render: () => playful ? (joking ? <JokeBubble onClose={() => setJoking(false)} /> : <BuddyBubble line={line} mood={atRisk ? 'think' : n > 0 ? 'wow' : 'happy'} size={84} compact><button type="button" className="b-btn" onClick={() => setN(n + 1)}>💡</button>{p.settings.jokes !== 'off' && <button type="button" className="b-btn" onClick={() => setJoking(true)} aria-label={t('Witz')}>😂</button>}<Link className="b-btn" to="/lernpartner" aria-label={t('Gespräch')}>💬</Link></BuddyBubble>) : null },
      { id: 'next', icon: '▶️', label: t('Tagesrunde'), wide: true, render: () => !hasLevel ? (
        <div className="card hero">
          <h2>{t('In welchem Spanischkurs bist du?')}</h2>
          <p>{t('Wähle dein Kurs-Niveau – die App zeigt dir dann passende Inhalte.')}</p>
          <div className="tabs lvlpick">{LEVELS.map((l) => <button key={l} onClick={() => actions.setSettings({ courseLevel: l })}>{l}</button>)}</div>
          <p><Link className="hero-link" to="/einstufung">{t('Unsicher? Einstufungstest →')}</Link></p>
        </div>
      ) : (
        <div className="card hero round">
          <Link to={doneRound ? '/runde' : running ? '/runde' : `/runde?start=${mins}`} className="rd-main" draggable={false}>
            <span className="cta-body">
              <small>{atRisk ? t('🔥 Rette deine {n}-Tage-Serie', { n: p.streak }) : t('Deine Tagesrunde')}</small>
              <b>{doneRound ? t('Geschafft für heute ✓') : running ? t('Weiter mit Schritt {a} von {b}', { a: round!.i + 1, b: round!.segs.length }) : t('{n} Schritte · ≈ {m} Min.', { n: segs.length, m: roundMinutes(segs) })}</b>
              <span className="rd-icons" aria-hidden>{segs.map((s, k) => <i key={k} className={round && k < round.i ? 'ok' : running && k === round!.i ? 'now' : ''}>{segInfo(s).icon}</i>)}</span>
            </span>
            <span className="cta-go">{doneRound ? '✓' : '▶'}</span>
          </Link>
          <div className="rd-foot">
            {!running && !doneRound && <span className="rd-mins" role="group" aria-label={t('Dauer')}>{ROUND_MINS.map((m) => <button key={m} type="button" aria-pressed={m === mins} className={m === mins ? 'on' : ''} onClick={() => actions.setSettings({ roundMin: m })}>{m}<small> {t('Min.')}</small></button>)}</span>}
            <Link to={nx.to} className="rd-direct" draggable={false}>{t('Direkt')}: {nx.icon} {t(nx.title)} ›</Link>
          </div>
        </div>
      ) },
      { id: 'stats', icon: '📈', label: t('Heute & Serie'), wide: true, render: () => (
        <div className="card statstrip">
          <div className="ss goal"><Ring pct={goalPct} size={54}><b>{Math.min(100, Math.round(goalPct * 100))}%</b></Ring><span><b>{today}/{p.settings.dailyGoalXp}</b><small>{t('XP heute')}</small></span></div>
          <div className="ss"><span className="ss-big">🔥 {p.streak}</span><small>{t('Serie')}{p.freezes > 0 ? ` · 🧊${p.freezes}` : ''}</small></div>
          <div className="ss"><span className="ss-big">🃏 {due}</span><small>{t('fällig')}</small></div>
        </div>
      ) },
      { id: 'road', icon: '🗺️', label: t('Kursweg'), wide: true, render: () => (
        <Link to="/lernpfad" className="dash-road" draggable={false}><span>🗺️</span><span className="dr-body"><b>{level} · {t('Zur Karte')}</b><span className="meter"><span style={{ width: `${Math.round(levelPct(p, level) * 100)}%` }} /></span></span><span className="dr-go">›</span></Link>
      ) },
      { id: 'quests', icon: '🎯', label: t('Tagesaufgaben & Woche'), wide: true, render: () => (
        <details className="fold">
          <summary>🎯 {t('Tagesaufgaben & Woche')}</summary>
          <WeekStrip p={p} />
          <Quests p={p} />
        </details>
      ) },
      { id: 'plan', icon: '🧭', label: t('Mein Weg heute'), render: () => {
        const steps = dailyPlan(p).slice(0, 5);
        return (
          <div className="card dash-plan">
            <div className="dp-head"><b>🧭 {t('Mein Weg heute')}</b><Link to="/mein-weg" draggable={false}>{t('Alle')} ›</Link></div>
            {steps.length === 0 ? <p className="muted">{t('Heute ist alles erledigt.')}</p> : steps.map((st, i) => (
              <Link key={st.id} to={st.to} className="dp-row" draggable={false}><span className="dp-n">{i + 1}</span><span className="dp-ico">{st.icon}</span><span className="dp-t"><b>{st.title}</b><small>{st.why}</small></span><span className="dp-min">{st.min} {t('Min.')}</span></Link>
            ))}
          </div>
        );
      } },
      { id: 'mastery', icon: '🧠', label: t('Wie sicher bist du?'), render: () => (
        <div className="dash-mastery"><p className="dp-head"><b>🧠 {t('Wie sicher bist du?')}</b><Link to="/fortschritt" draggable={false}>{t('Alle')} ›</Link></p><MasteryPanel limit={5} /></div>
      ) },
      { id: 'gotd', icon: game.icon, label: game.title, render: () => tile(`/spiele/${game.id}`, game.icon, game.title, t('Spiel des Tages')) },
    ];
    for (const g of NAV_GROUPS) for (const [to, icon, label, sub] of g.items) {
      if (to === '/') continue;
      const hot = (to === '/vokabeltrainer' && due > 0) || (to === '/fehler' && openMistakes > 0);
      const s2 = to === '/vokabeltrainer' ? (due ? t('{n} fällig', { n: due }) : t('alles erledigt')) : to === '/fehler' && openMistakes > 0 ? t('{n} offen', { n: openMistakes }) : sub ? t(sub) : undefined;
      w.push({ id: `t:${to}`, icon, label: t(label), render: () => tile(to, icon, t(label), s2, hot) });
    }
    return w;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, playful, joking, line, atRisk, n, hasLevel, nx.to, nx.title, nx.sub, nx.icon, goalPct, today, due, openMistakes, level, game.id, p.streak, p.freezes, p.settings.jokes, p.settings.dailyGoalXp, p.xp, p, segs, mins]);

  const byId = (id: string) => registry.find((x) => x.id === id);
  const layout = (p.settings.dashLayout ?? DEFAULT_LAYOUT).filter((id) => !!byId(id));
  const hidden = registry.filter((x) => !layout.includes(x.id));
  const save = (l: string[]) => actions.setSettings({ dashLayout: l });
  const fit = useFitHeight();

  return (
    <div className="dash" ref={fit}>
      <div className="page-head">
        <h1 className="greet">{playful ? greeting() : t('Übersicht')}</h1>
        <Link className="chip level-chip" to="/einstellungen" title={t('Mein Kurs-Niveau')}>{p.settings.courseName || `${t('Kurs')} ${level}`}{p.settings.courseUnit ? ` · ${t('E')}${p.settings.courseUnit}` : ''}</Link>
      </div>
      <WidgetGrid layout={layout} byId={byId} hidden={hidden} onChange={save} onReset={() => actions.setSettings({ dashLayout: undefined })} />
      <StorageNote xp={p.xp} />
    </div>
  );
}

/** Startseiten-Widgets: im „Anpassen“-Modus per Drag & Drop sortieren, entfernen und hinzufügen */
function WidgetGrid({ layout, byId, hidden, onChange, onReset }: {
  layout: string[];
  byId: (id: string) => { id: string; icon: ReactNode; label: string; wide?: boolean; render: () => ReactNode } | undefined;
  hidden: { id: string; icon: ReactNode; label: string }[];
  onChange: (l: string[]) => void;
  onReset: () => void;
}) {
  const t = useT();
  const [edit, setEdit] = useState(false);
  const [adding, setAdding] = useState(false);
  const [live, setLive] = useState<string[] | null>(null);
  const ids = live ?? layout;
  const grid = useRef<HTMLDivElement>(null);
  const g = useRef<{ id: string } | null>(null);
  const [ghost, setGhost] = useState<{ id: string; x: number; y: number; w: number; h: number; ox: number; oy: number } | null>(null);
  const down = (e: React.PointerEvent<HTMLElement>, id: string) => {
    if (!edit || (e.target as HTMLElement).closest('.dw-x')) return;
    const r = e.currentTarget.getBoundingClientRect();
    g.current = { id };
    e.currentTarget.setPointerCapture(e.pointerId);
    setGhost({ id, x: r.left, y: r.top, w: r.width, h: Math.min(r.height, 90), ox: e.clientX - r.left, oy: e.clientY - r.top });
    setLive(ids);
  };
  const move = (e: React.PointerEvent<HTMLElement>) => {
    const s = g.current; if (!s || !ghost) return;
    setGhost({ ...ghost, x: e.clientX - ghost.ox, y: e.clientY - ghost.oy });
    const kids = Array.from(grid.current?.querySelectorAll<HTMLElement>('[data-id]') ?? []);
    const hit = kids.find((k) => { if (k.dataset.id === s.id) return false; const b = k.getBoundingClientRect(); return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom; });
    if (hit) {
      const cur = live ?? ids; const from = cur.indexOf(s.id), to = cur.indexOf(hit.dataset.id!);
      const nn = [...cur]; nn.splice(from, 1); nn.splice(to, 0, s.id);
      setLive(nn);
    }
  };
  const up = () => { if (!g.current) return; g.current = null; setGhost(null); if (live) onChange(live); setLive(null); };
  const remove = (id: string) => onChange(layout.filter((x) => x !== id));
  const gw = ghost ? byId(ghost.id) : null;
  return (
    <div className="quick-wrap">
      {edit && (
        <div className="dash-bar">
          <button type="button" className="chip on" onClick={() => { setEdit(false); setAdding(false); }}>{t('✓ Fertig')}</button>
          <button type="button" className={`chip${adding ? ' on' : ''}`} onClick={() => setAdding(!adding)}>＋ {t('Hinzufügen')} ({hidden.length})</button>
          <button type="button" className="chip" onClick={onReset}>{t('Zurücksetzen')}</button>
        </div>
      )}
      {edit && adding && (
        <div className="dash-add">
          {hidden.length === 0 && <small className="muted">{t('Alles ist schon auf der Startseite.')}</small>}
          {hidden.map((h) => <button key={h.id} type="button" className="chip" onClick={() => onChange([...layout, h.id])}>＋ {h.icon} {h.label}</button>)}
        </div>
      )}
      <div className={`dgrid${edit ? ' editing' : ''}`} ref={grid}>
        {ids.map((id) => {
          const w = byId(id); if (!w) return null;
          const node = w.render(); if (!node && !edit) return null;
          return (
            <div key={id} data-id={id} className={`dw${w.wide ? ' wide' : ''}${HALF.has(id) ? ' half' : ''}${DESK.has(id) && !edit ? ' desk' : ''}${ghost?.id === id ? ' ghosted' : ''}`}
              onPointerDown={(e) => down(e, id)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
              {node ?? <div className="card muted small center">{w.icon} {w.label} ({t('im verspielten Stil')})</div>}
              {edit && <button type="button" className="dw-x" aria-label={t('Entfernen')} onClick={() => remove(id)}>✕</button>}
              {edit && <span className="dw-grip" aria-hidden>⠿</span>}
            </div>
          );
        })}
      </div>
      {!edit && <div className="quick-head"><button type="button" className="chip" onClick={() => setEdit(true)}>{t('↕ Anpassen')}</button></div>}
      {ghost && gw && createPortal(<div className="hub-tile drag-tile" style={{ left: ghost.x, top: ghost.y, width: ghost.w, height: ghost.h }}><span className="ht-ico">{gw.icon}</span><span className="ht-body"><b>{gw.label}</b></span></div>, document.body)}
    </div>
  );
}

/** Startseite füllt auf dem Handy genau den sichtbaren Bereich (kein Scrollen, keine Leerfläche): setzt --dash-h */
function useFitHeight() {
  const el = useRef<HTMLDivElement | null>(null);
  const apply = () => {
    const d = el.current; if (!d) return;
    const bar = document.querySelector('.tabbar');
    const limit = bar && getComputedStyle(bar).display !== 'none' ? bar.getBoundingClientRect().top : window.innerHeight;
    const h = limit - d.getBoundingClientRect().top - 6;
    d.style.setProperty('--dash-h', `${Math.max(0, Math.floor(h))}px`);
  };
  useEffect(() => {
    apply();
    window.addEventListener('resize', apply);
    const t = window.setTimeout(apply, 300);
    return () => { window.removeEventListener('resize', apply); clearTimeout(t); };
  });
  return (n: HTMLDivElement | null) => { el.current = n; };
}
