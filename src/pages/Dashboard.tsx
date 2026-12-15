import { Link } from 'react-router-dom';
import { Quests, WeekStrip } from '../components/Quests';
import { Ring } from '../components/Ring';
import { VOCAB } from '../content/vocab';
import { isDue } from '../lib/srs';
import { nextUp } from '../lib/nextUp';
import { levelFromXp, todayKey } from '../lib/xp';
import { actions, useLevel, useProgress } from '../store';
import { LEVELS, LEVEL_INFO } from '../types';

const SKILLS = [['/grammatik', '📖', 'Grammatik'], ['/wortschatz', '🧠', 'Wortschatz'], ['/vokabeltrainer', '🃏', 'Vokabeln'], ['/verbentrainer', '🔁', 'Verben'], ['/hoeren', '🎧', 'Hören'], ['/lesen', '📰', 'Lesen'], ['/sprechen', '🎤', 'Sprechen'], ['/schreiben', '✍️', 'Schreiben']];

function greeting() {
  const h = new Date().getHours();
  return h < 6 ? 'Noch wach' : h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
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
  return (
    <>
      <div className="page-head">
        <div><p className="eyebrow">{greeting()}</p><h1>¡Hola! 👋</h1></div>
        <Link className="chip level-chip" to="/einstellungen" title="Mein Kurs-Niveau">{level}</Link>
      </div>

      {!hasLevel ? (
        <div className="card hero">
          <h2>In welchem Spanischkurs bist du?</h2>
          <p>Wähle dein aktuelles Kurs-Niveau – die App zeigt dir dann passende Inhalte. Du kannst es jederzeit ändern.</p>
          <div className="tabs lvlpick">{LEVELS.map((l) => <button key={l} onClick={() => actions.setSettings({ courseLevel: l })}>{l}</button>)}</div>
          <p><Link className="hero-link" to="/einstufung">Level unsicher? Einstufungstest machen →</Link></p>
        </div>
      ) : (
        <Link to={nx.to} className="card hero cta">
          <span className="cta-ico">{nx.icon}</span>
          <span className="cta-body"><small>{atRisk ? `🔥 Rette deine ${p.streak}-Tage-Serie` : 'Weiter lernen'}</small><b>{nx.title}</b><small>{nx.sub}</small></span>
          <span className="cta-go">▶</span>
        </Link>
      )}

      {atRisk && hasLevel && <div className="notice">Heute noch keine XP – schon <b>5 Minuten</b> halten deine Serie am Leben.{p.freezes > 0 && ` (🧊 ${p.freezes} Streak-Schutz bereit)`}</div>}

      <div className="stats">
        <div className="card stat goalcard">
          <Ring pct={goalPct} size={92}><b>{Math.min(100, Math.round(goalPct * 100))}%</b></Ring>
          <div><h3>Tagesziel</h3><p className="muted">{today} / {p.settings.dailyGoalXp} XP</p></div>
        </div>
        <div className="card stat"><div className="stat-big">🔥 {p.streak}</div><h3>Tage Serie</h3><p className="muted">Rekord {p.bestStreak}{p.freezes > 0 ? ` · 🧊 ${p.freezes}` : ''}</p></div>
        <div className="card stat"><div className="stat-big">{due}</div><h3>Fällig</h3><p className="muted">{Object.keys(p.cards).length}/{VOCAB.length} Wörter</p></div>
        <div className="card stat"><div className="stat-big">Lv {lvl}</div><h3>{p.xp} XP</h3><div className="meter"><span style={{ width: `${(into / span) * 100}%` }} /></div><p className="muted">noch {span - into} bis Lv {lvl + 1}</p></div>
      </div>

      <div className="card"><div className="card-head"><h3>Diese Woche</h3></div><WeekStrip p={p} /></div>
      <Quests p={p} />

      <h2>Üben – {LEVEL_INFO[level].name}</h2>
      <div className="grid skills">
        {SKILLS.map(([to, i, l]) => <Link key={to} to={to} className="card tile"><span className="emoji">{i}</span>{l}</Link>)}
      </div>
      {hasLevel && (
        <div className="card course">
          <div><span className="badge">{level}</span> <b>{p.settings.courseName || `Kurs ${level}`}</b>
            <div className="muted">{p.settings.courseUnit ? `Einheit ${p.settings.courseUnit} · ` : ''}{LEVEL_INFO[level].desc}</div></div>
          <Link className="chip" to="/einstellungen">Ändern</Link>
        </div>
      )}
    </>
  );
}
