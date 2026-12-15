import { Link } from 'react-router-dom';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { isDue } from '../lib/srs';
import { levelFromXp, todayKey } from '../lib/xp';
import { actions, useLevel, useProgress } from '../store';
import { LEVELS, LEVEL_INFO } from '../types';

export default function Dashboard() {
  const p = useProgress();
  const level = useLevel();
  const hasLevel = !!p.settings.courseLevel;
  const due = Object.entries(p.cards).filter(([, c]) => isDue(c)).length;
  const next = LESSONS.find((l) => l.level === level && !p.lessons[l.id]) ?? LESSONS.find((l) => !p.lessons[l.id]);
  const today = p.dayXp[todayKey()] ?? 0;
  const goal = Math.min(100, Math.round((today / p.settings.dailyGoalXp) * 100));
  const { lvl, into, span } = levelFromXp(p.xp);
  return (
    <>
      <h1>¡Hola! 👋</h1>
      {!hasLevel ? (
        <div className="card hero">
          <h2>In welchem Spanischkurs bist du?</h2>
          <p>Wähle dein aktuelles Kurs-Niveau – die App zeigt dir dann passende Inhalte zum Kurs. Du kannst es jederzeit ändern.</p>
          <div className="tabs lvlpick">{LEVELS.map((l) => <button key={l} onClick={() => actions.setSettings({ courseLevel: l })}>{l}</button>)}</div>
          <p><Link className="hero-link" to="/einstufung">Level unsicher? Einstufungstest machen →</Link></p>
        </div>
      ) : (
        <div className="card course">
          <div><span className="badge">{level}</span> <b>{p.settings.courseName || `Kurs ${level}`}</b>
            <div className="muted">{p.settings.courseUnit ? `Einheit ${p.settings.courseUnit} · ` : ''}{LEVEL_INFO[level].name} – {LEVEL_INFO[level].desc}</div></div>
          <Link className="chip" to="/einstellungen">Ändern</Link>
        </div>
      )}
      <div className="grid">
        <div className="card">
          <h3>Tagesziel</h3>
          <div className="meter"><span style={{ width: `${goal}%` }} /></div>
          <p>{today} / {p.settings.dailyGoalXp} XP · 🔥 {p.streak} Tage</p>
        </div>
        <div className="card">
          <h3>Wiederholen</h3>
          <p className="big">{due}</p>
          <p className="muted">fällige Karten · {Object.keys(p.cards).length}/{VOCAB.length} gelernt</p>
          <Link className="btn" to="/wortschatz">Zum Wortschatz</Link>
        </div>
        <div className="card">
          <h3>Nächste Lektion</h3>
          {next ? (<><p><b>{next.level}</b> · {next.title}</p><p className="muted">{next.objective}</p><Link className="btn primary" to={`/lektion/${next.id}`}>Los geht’s</Link></>)
            : <p>Alle Lektionen abgeschlossen – neue Inhalte folgen! 🎉</p>}
        </div>
        <div className="card">
          <h3>Stufe {lvl}</h3>
          <div className="meter"><span style={{ width: `${(into / span) * 100}%` }} /></div>
          <p className="muted">{into}/{span} XP bis zur nächsten Stufe</p>
        </div>
      </div>
      <h2>Zum Kurs {level} üben</h2>
      <div className="grid skills">
        {[['/grammatik', '📖', 'Grammatik'], ['/wortschatz', '🧠', 'Wortschatz'], ['/vokabeltrainer', '🃏', 'Vokabeltrainer'], ['/verbentrainer', '🔁', 'Verbentrainer'], ['/hoeren', '🎧', 'Hören'], ['/lesen', '📰', 'Lesen'], ['/sprechen', '🎤', 'Sprechen'], ['/schreiben', '✍️', 'Schreiben']].map(([to, i, l]) => (
          <Link key={to} to={to} className="card tile"><span className="emoji">{i}</span>{l}</Link>
        ))}
      </div>
    </>
  );
}
