import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BuddyBubble, JokeBubble } from '../components/Buddy';
import { buddyLine, greetLine } from '../lib/buddy';
import { Quests, WeekStrip } from '../components/Quests';
import { Ring } from '../components/Ring';
import { gameOfDay } from '../games';
import { isDue } from '../lib/srs';
import { nextUp } from '../lib/nextUp';
import { levelFromXp, todayKey } from '../lib/xp';
import { actions, useLevel, useProgress } from '../store';
import { LEVELS, LEVEL_INFO } from '../types';

function greeting() {
  const h = new Date().getHours();
  return h < 6 ? 'Noch wach?' : h < 12 ? '¡Buenos días!' : h < 19 ? '¡Buenas tardes!' : '¡Buenas noches!';
}

export default function Dashboard() {
  const p = useProgress();
  const level = useLevel();
  const hasLevel = !!p.settings.courseLevel;
  const due = Object.values(p.cards).filter(isDue).length;
  const today = p.dayXp[todayKey()] ?? 0;
  const goalPct = today / p.settings.dailyGoalXp;
  const { lvl, into, span } = levelFromXp(p.xp);
  const nx = nextUp(p);
  const atRisk = p.streak > 0 && today === 0;
  const game = gameOfDay();
  const playful = p.settings.style === 'playful';
  const [n, setN] = useState(0);
  const [joking, setJoking] = useState(false);
  const line = useMemo(() => (n > 0 ? buddyLine('facts') : goalPct >= 1 ? buddyLine('goal') : atRisk ? buddyLine('risk') : greetLine(p.settings.learnerName)), [n, goalPct >= 1, atRisk]);
  const quick = [
    { to: '/vokabeltrainer', icon: '🃏', label: 'Vokabeln', sub: due ? `${due} fällig` : 'alles erledigt', hot: due > 0 },
    { to: `/spiele/${game.id}`, icon: game.icon, label: game.title, sub: 'Spiel des Tages' },
    { to: '/verbentrainer', icon: '🔁', label: 'Verben', sub: 'Konjugation' },
    { to: '/nachschlagen', icon: '🔍', label: 'Nachschlagen', sub: 'Grammatik & Verben' },
  ];
  return (
    <>
      <div className="page-head">
        <h1 className="greet">{playful ? greeting() : 'Übersicht'}</h1>
        <Link className="chip level-chip" to="/einstellungen" title="Mein Kurs-Niveau">{p.settings.courseName || `Kurs ${level}`}{p.settings.courseUnit ? ` · E${p.settings.courseUnit}` : ''}</Link>
      </div>

      {playful && (joking ? <JokeBubble onClose={() => setJoking(false)} /> : <BuddyBubble line={line} mood={atRisk ? 'think' : n > 0 ? 'wow' : 'happy'} size={118}><button type="button" className="b-btn" onClick={() => setN(n + 1)}>💡 Noch was?</button>{p.settings.jokes !== 'off' && <button type="button" className="b-btn" onClick={() => setJoking(true)}>😂 Witz</button>}<Link className="b-btn" to="/lernpartner">💬 Gespräch</Link></BuddyBubble>)}

      {!hasLevel ? (
        <div className="card hero">
          <h2>In welchem Spanischkurs bist du?</h2>
          <p>Wähle dein Kurs-Niveau – die App zeigt dir dann passende Inhalte.</p>
          <div className="tabs lvlpick">{LEVELS.map((l) => <button key={l} onClick={() => actions.setSettings({ courseLevel: l })}>{l}</button>)}</div>
          <p><Link className="hero-link" to="/einstufung">Unsicher? Einstufungstest →</Link></p>
        </div>
      ) : (
        <Link to={nx.to} className="card hero cta">
          <span className="cta-ico">{nx.icon}</span>
          <span className="cta-body"><small>{atRisk ? `🔥 Rette deine ${p.streak}-Tage-Serie` : 'Weiter lernen'}</small><b>{nx.title}</b><small>{nx.sub}</small></span>
          <span className="cta-go">▶</span>
        </Link>
      )}

      <div className="card statstrip">
        <div className="ss goal"><Ring pct={goalPct} size={54}><b>{Math.min(100, Math.round(goalPct * 100))}%</b></Ring><span><b>{today}/{p.settings.dailyGoalXp}</b><small>XP heute</small></span></div>
        <div className="ss"><span className="ss-big">🔥 {p.streak}</span><small>Serie{p.freezes > 0 ? ` · 🧊${p.freezes}` : ''}</small></div>
        <div className="ss"><span className="ss-big">🃏 {due}</span><small>fällig</small></div>
        <div className="ss"><span className="ss-big">Lv {lvl}</span><div className="meter"><span style={{ width: `${(into / span) * 100}%` }} /></div></div>
        <div className="ss-week"><WeekStrip p={p} /></div>
      </div>

      <div className="quick">
        {quick.map((q) => (
          <Link key={q.to} to={q.to} className="hub-tile">
            <span className="ht-ico">{q.icon}</span>
            <span className="ht-body"><b>{q.label}</b><small className={q.hot ? 'hot' : ''}>{q.sub}</small></span>
          </Link>
        ))}
      </div>

      <Quests p={p} />
      {hasLevel && <p className="muted small center">{level} · {LEVEL_INFO[level].name} – {LEVEL_INFO[level].desc}</p>}
    </>
  );
}
