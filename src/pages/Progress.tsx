import { CURRICULUM } from '../content/curriculum';
import { GRAMMAR } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { ACHIEVEMENTS } from '../lib/achievements';
import { todayKey } from '../lib/xp';
import { useProgress } from '../store';
import { LEVELS, type Skill } from '../types';

const SKILLS: Record<Skill, string> = { grammar: 'Grammatik', vocab: 'Wortschatz', listening: 'Hören', reading: 'Lesen', speaking: 'Sprechen', writing: 'Schreiben' };

export default function Progress() {
  const p = useProgress();
  const maxSkill = Math.max(10, ...Object.values(p.skillXp));
  const days = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (27 - i)); return todayKey(d); });
  const maxDay = Math.max(10, ...days.map((d) => p.dayXp[d] ?? 0));
  const mature = Object.values(p.cards).filter((c) => c.interval >= 21).length;
  return (
    <>
      <h1>Fortschritt</h1>
      <div className="grid">
        <div className="card"><h3>XP gesamt</h3><p className="big">{p.xp}</p></div>
        <div className="card"><h3>Serie</h3><p className="big">🔥 {p.streak}</p><p className="muted">Rekord {p.bestStreak}</p></div>
        <div className="card"><h3>Wörter</h3><p className="big">{Object.keys(p.cards).length}</p><p className="muted">{mature} gefestigt (≥ 21 Tage)</p></div>
        <div className="card"><h3>Texte</h3><p className="big">{p.writing.length}</p></div>
      </div>
      <h2>Erfolge <span className="pill">{Object.keys(p.achievements).length}/{ACHIEVEMENTS.length}</span></h2>
      <div className="trophies">{ACHIEVEMENTS.map((a) => (
        <div key={a.id} className={`trophy ${p.achievements[a.id] ? 'got' : ''}`} title={a.desc}>
          <span className="t-ico">{p.achievements[a.id] ? a.icon : '🔒'}</span><b>{a.title}</b><small>{a.desc}</small>
        </div>
      ))}</div>
      <h2>Fertigkeiten</h2>
      <div className="card">{(Object.keys(SKILLS) as Skill[]).map((s) => (
        <div key={s} className="barrow"><span>{SKILLS[s]}</span><div className="meter"><span style={{ width: `${(p.skillXp[s] / maxSkill) * 100}%` }} /></div><span>{p.skillXp[s]}</span></div>
      ))}</div>
      <h2>Letzte 28 Tage</h2>
      <div className="card"><div className="spark" role="img" aria-label="XP pro Tag">{days.map((d) => <span key={d} title={`${d}: ${p.dayXp[d] ?? 0} XP`} style={{ height: `${Math.max(4, ((p.dayXp[d] ?? 0) / maxDay) * 100)}%` }} />)}</div></div>
      <h2>Abdeckung nach Niveau</h2>
      <div className="tablewrap"><table><thead><tr><th>Niveau</th><th>Lektionen</th><th>Grammatik</th><th>Wörter</th></tr></thead><tbody>
        {LEVELS.map((l) => {
          const ls = LESSONS.filter((x) => x.level === l); const gs = GRAMMAR.filter((x) => x.level === l); const vs = VOCAB.filter((x) => x.level === l);
          return <tr key={l}><td><b>{l}</b></td>
            <td>{ls.filter((x) => p.lessons[x.id]).length}/{ls.length}</td>
            <td>{gs.filter((x) => p.grammar[x.id]).length}/{CURRICULUM.filter((c) => c.level === l).length}</td>
            <td>{vs.filter((x) => p.cards[x.id]).length}/{vs.length}</td></tr>;
        })}</tbody></table></div>
    </>
  );
}
