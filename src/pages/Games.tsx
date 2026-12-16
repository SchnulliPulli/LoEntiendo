import { useCallback, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GAMES, gameById, gameOfDay, type GameDef } from '../games';
import { actions, useLevel, useProgress } from '../store';
import { LEVELS, type Level } from '../types';

export function GamesHub() {
  const p = useProgress();
  const day = gameOfDay();
  const [area, setArea] = useState<'Alle' | GameDef['area']>('Alle');
  const list = GAMES.filter((g) => area === 'Alle' || g.area === area);
  return (
    <>
      <h1>Spiele</h1>
      <Link to={`/spiele/${day.id}`} className="card hero cta compact-cta">
        <span className="cta-ico">{day.icon}</span>
        <span className="cta-body"><small>Spiel des Tages</small><b>{day.title}</b><small>{day.desc}</small></span>
        <span className="cta-go">▶</span>
      </Link>
      <div className="tabs">{(['Alle', 'Wortschatz', 'Grammatik', 'Rechtschreibung', 'Hören'] as const).map((a) => <button key={a} className={area === a ? 'on' : ''} onClick={() => setArea(a)}>{a}</button>)}</div>
      <div className="game-grid">
        {list.map((g) => {
          const s = p.games?.[g.id];
          return (
            <Link key={g.id} to={`/spiele/${g.id}`} className="card game-tile">
              <span className="gt-ico">{g.icon}</span>
              <span className="gt-body"><b>{g.title}</b><small>{g.desc}</small></span>
              <span className="gt-meta">{g.kind === 'Groß' && <em>groß</em>}{s ? <small>🏆 {s.best}</small> : <small>neu</small>}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

export function GamePage() {
  const { id = '' } = useParams();
  const g = gameById(id);
  const mine = useLevel();
  const p = useProgress();
  const [level, setLevel] = useState<Level>(mine);
  const [phase, setPhase] = useState<'start' | 'play' | 'end'>('start');
  const [run, setRun] = useState(0);
  const [res, setRes] = useState<{ score: number; record: boolean; xp: number; summary?: ReactNode } | null>(null);
  const end = useCallback((score: number, summary?: ReactNode) => {
    if (!g) return;
    const record = actions.finishGame(g.id, score);
    const xp = score > 0 ? g.xp(score) : 0;
    if (xp) actions.addXp(xp, g.skill);
    setRes({ score, record, xp, summary }); setPhase('end');
  }, [g]);
  if (!g) return <p>Spiel nicht gefunden. <Link to="/spiele">Zurück</Link></p>;
  const best = p.games?.[g.id]?.best;
  const others = GAMES.filter((x) => x.id !== g.id).slice(0, 3);
  return (
    <>
      <div className="page-head"><p className="muted"><Link to="/spiele">← Spiele</Link></p>{phase === 'play' && <button className="chip" onClick={() => setPhase('start')}>Abbrechen</button>}</div>
      {phase === 'start' && (
        <div className="card game-start">
          <span className="gs-ico">{g.icon}</span>
          <h1>{g.title}</h1>
          <p>{g.desc}</p>
          {best !== undefined && <p className="muted">🏆 Rekord: {best}</p>}
          <p className="eyebrow">Niveau</p>
          <div className="tabs center-tabs">{LEVELS.map((l) => <button key={l} className={level === l ? 'on' : ''} onClick={() => setLevel(l)}>{l}</button>)}</div>
          <button className="btn primary wide" onClick={() => { setPhase('play'); setRun(run + 1); }}>▶ Spielen</button>
        </div>
      )}
      {phase === 'play' && <div className="game-area" key={run}><g.Comp level={level} onEnd={end} /></div>}
      {phase === 'end' && res && (
        <div className="card game-end center">
          <span className="gs-ico">{res.record ? '🏆' : g.icon}</span>
          <h2>{res.record ? 'Neuer Rekord!' : 'Runde vorbei'}</h2>
          <p className="big">{res.score} Punkte</p>
          <div className="gains"><span className="gain xp">+{res.xp} XP</span><span className="gain">🏆 {Math.max(res.score, best ?? 0)}</span></div>
          {res.summary}
          <div className="row center"><button className="btn primary" onClick={() => { setPhase('play'); setRun(run + 1); }}>Nochmal</button><Link className="btn" to="/spiele">Alle Spiele</Link></div>
          <p className="eyebrow">Auch probieren</p>
          <div className="row center">{others.map((o) => <Link key={o.id} className="chip" to={`/spiele/${o.id}`} onClick={() => setPhase('start')}>{o.icon} {o.title}</Link>)}</div>
        </div>
      )}
    </>
  );
}
