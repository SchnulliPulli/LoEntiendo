import { Link } from 'react-router-dom';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { isDue } from '../lib/srs';
import { levelFromXp, todayKey } from '../lib/xp';
import { useProgress } from '../store';

export default function Dashboard() {
  const p = useProgress();
  const due = Object.entries(p.cards).filter(([, c]) => isDue(c)).length;
  const next = LESSONS.find((l) => !p.lessons[l.id]);
  const today = p.dayXp[todayKey()] ?? 0;
  const goal = Math.min(100, Math.round((today / p.settings.dailyGoalXp) * 100));
  const { lvl, into, span } = levelFromXp(p.xp);
  return (
    <>
      <h1>¡Hola! 👋</h1>
      {!p.placement && (
        <div className="card hero">
          <h2>Welches Niveau hast du?</h2>
          <p>Mach den 5-Minuten-Einstufungstest und starte genau dort, wo es passt.</p>
          <Link className="btn primary" to="/einstufung">Einstufungstest starten</Link>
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
      <h2>Fertigkeiten trainieren</h2>
      <div className="grid skills">
        {[['/grammatik', '📖', 'Grammatik'], ['/wortschatz', '🧠', 'Wortschatz'], ['/hoeren', '🎧', 'Hören'], ['/lesen', '📰', 'Lesen'], ['/sprechen', '🎤', 'Sprechen'], ['/schreiben', '✍️', 'Schreiben']].map(([to, i, l]) => (
          <Link key={to} to={to} className="card tile"><span className="emoji">{i}</span>{l}</Link>
        ))}
      </div>
    </>
  );
}
