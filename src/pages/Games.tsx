import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { fx } from '../lib/fx';
import { Link, useParams } from 'react-router-dom';
import { GAMES, gameById, gameOfDay, type GameDef } from '../games';
import { actions, useLevel, useProgress, useT } from '../store';
import { useImmersive } from '../lib/immersive';
import { LevelTabs } from '../components/LevelTabs';
import type { Level } from '../types';

export function GamesHub() {
  const p = useProgress();
  const day = gameOfDay();
  const t = useT();
  const [area, setArea] = useState<'Alle' | GameDef['area']>('Alle');
  const list = GAMES.filter((g) => area === 'Alle' || g.area === area);
  return (
    <>
      <h1>{t('Spiele')}</h1>
      <Link to={`/spiele/${day.id}`} className="card hero cta compact-cta">
        <span className="cta-ico">{day.icon}</span>
        <span className="cta-body"><small>{t('Spiel des Tages')}</small><b>{t(day.title)}</b><small>{t(day.desc)}</small></span>
        <span className="cta-go">▶</span>
      </Link>
      <div className="tabs">{(['Alle', 'Wortschatz', 'Grammatik', 'Rechtschreibung', 'Hören'] as const).map((a) => <button key={a} className={area === a ? 'on' : ''} onClick={() => setArea(a)}>{t(a)}</button>)}</div>
      <div className="game-grid">
        {list.map((g) => {
          const s = p.games?.[g.id];
          return (
            <Link key={g.id} to={`/spiele/${g.id}`} className="card game-tile">
              <span className="gt-ico">{g.icon}</span>
              <span className="gt-body"><b>{t(g.title)}</b><small>{t(g.desc)}</small></span>
              <span className="gt-meta">{g.kind === 'Groß' && <em>{t('groß')}</em>}{s ? <small>🏆 {s.best}</small> : <small>{t('neu')}</small>}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

/** Zahl zählt in ~0,8 s hoch */
function CountUp({ to }: { to: number }) {
  const [v, setV] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    const t0 = performance.now(), dur = Math.min(900, 200 + to * 12);
    const step = (t: number) => { const k = Math.min(1, (t - t0) / dur); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf.current = requestAnimationFrame(step); };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [to]);
  return <span className="countup">{v}</span>;
}

export function GamePage() {
  const { id = '' } = useParams();
  const g = gameById(id);
  const mine = useLevel();
  const p = useProgress();
  const t = useT();
  const [level, setLevel] = useState<Level>(mine);
  const [phase, setPhase] = useState<'start' | 'play' | 'end'>('start');
  const [run, setRun] = useState(0);
  useImmersive('game', phase === 'play');
  const [res, setRes] = useState<{ score: number; record: boolean; xp: number; summary?: ReactNode } | null>(null);
  useEffect(() => { if (phase === 'end' && res && (res.score > 0 || res.record)) { const id = window.setTimeout(() => fx('win', { x: innerWidth / 2, y: innerHeight * 0.3 }), 250); return () => window.clearTimeout(id); } }, [phase, res]);
  const end = useCallback((score: number, summary?: ReactNode) => {
    if (!g) return;
    const record = actions.finishGame(g.id, score);
    const xp = score > 0 ? g.xp(score) : 0;
    if (xp) actions.addXp(xp, g.skill);
    setRes({ score, record, xp, summary }); setPhase('end');
  }, [g]);
  if (!g) return <p>{t('Spiel nicht gefunden.')} <Link to="/spiele">{t('Zurück')}</Link></p>;
  const best = p.games?.[g.id]?.best;
  const others = GAMES.filter((x) => x.id !== g.id).slice(0, 3);
  return (
    <>
      <div className="page-head"><p className="muted"><Link to="/spiele">← {t('Spiele')}</Link></p>{phase === 'play' && <button className="chip" onClick={() => setPhase('start')}>{t('Abbrechen')}</button>}</div>
      {phase === 'start' && (
        <div className="card game-start">
          <span className="gs-ico">{g.icon}</span>
          <h1>{t(g.title)}</h1>
          <p>{t(g.desc)}</p>
          {best !== undefined && <p className="muted">🏆 {t('Rekord')}: {best}</p>}
          <p className="eyebrow">{t('Niveau')}</p>
          <LevelTabs value={level} onChange={(l) => l !== 'all' && setLevel(l)} />
          <button className="btn primary wide" onClick={() => { setPhase('play'); setRun(run + 1); }}>▶ {t('Spielen')}</button>
        </div>
      )}
      {phase === 'play' && <div className="game-area" key={run}><g.Comp level={level} onEnd={end} /></div>}
      {phase === 'end' && res && (
        <div className="card game-end center">
          <span className="gs-ico">{res.record ? '🏆' : g.icon}</span>
          <h2>{res.record ? t('Neuer Rekord!') : t('Runde vorbei')}</h2>
          <p className="big"><CountUp to={res.score} /> {t('Punkte')}</p>
          <div className="gains"><span className="gain xp">+{res.xp} XP</span><span className="gain">🏆 {Math.max(res.score, best ?? 0)}</span></div>
          {res.summary}
          <div className="row center"><button className="btn primary" onClick={() => { setPhase('play'); setRun(run + 1); }}>{t('Nochmal')}</button><Link className="btn" to="/spiele">{t('Alle Spiele')}</Link></div>
          <p className="eyebrow">{t('Auch probieren')}</p>
          <div className="row center">{others.map((o) => <Link key={o.id} className="chip" to={`/spiele/${o.id}`} onClick={() => setPhase('start')}>{o.icon} {t(o.title)}</Link>)}</div>
        </div>
      )}
    </>
  );
}
