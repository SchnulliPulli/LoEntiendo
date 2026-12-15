import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LevelTabs } from '../components/LevelTabs';
import { COURSE } from '../content/course';
import { grammarById } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { LEVEL_INFO, type Level } from '../types';
import { useLevel, useProgress } from '../store';

export default function Path() {
  const p = useProgress();
  const mine = useLevel();
  const [lvl, setLvl] = useState<Level>(mine);
  const units = COURSE[lvl];
  const list = LESSONS.filter((l) => l.level === lvl).sort((a, b) => a.unit - b.unit);
  const lessonCard = (l: (typeof LESSONS)[number]) => {
    const s = p.lessons[l.id];
    return (
      <Link key={l.id} to={`/lektion/${l.id}`} className={`card node ${s ? 'done' : ''}`}>
        <span className="num">{s ? '✓' : l.unit}</span>
        <div><h3>{l.title}</h3><p className="muted">{l.objective}</p>{s && <p className="muted">Bestes Ergebnis: {Math.round(s.best * 100)} %</p>}</div>
      </Link>
    );
  };
  return (
    <>
      <h1>Lernpfad</h1>
      <LevelTabs value={lvl} onChange={(l) => l !== 'all' && setLvl(l)} />
      <p className="muted">{lvl} – {LEVEL_INFO[lvl].name}: {LEVEL_INFO[lvl].desc}</p>
      {units ? (
        <div className="path">
          {units.map((u) => {
            const words = VOCAB.filter((v) => v.level === lvl && v.units?.includes(u.n));
            const learned = words.filter((v) => p.cards[v.id]).length;
            const current = p.settings.courseUnit === u.n;
            const ls = list.filter((l) => l.unit === u.n);
            return (
              <section key={u.n} className={`card unit ${current ? 'current' : ''}`}>
                <div className="unit-head">
                  <span className="num">{u.n}</span>
                  <div><h3>Einheit {u.n}: {u.title}</h3>
                    <p className="muted">{u.topics.join(' · ')}</p></div>
                  {current && <span className="badge">aktuell</span>}
                </div>
                <div className="meter" title={`${learned}/${words.length} Wörter gelernt`}><span style={{ width: `${words.length ? (learned / words.length) * 100 : 0}%` }} /></div>
                <p className="muted">{learned}/{words.length} Wörter gelernt</p>
                <div className="row">
                  <Link className="btn primary" to={`/wortschatz?level=${lvl}&unit=${u.n}`}>🧠 Wortschatz</Link>
                  <Link className="btn" to={`/wortschatz?level=${lvl}&unit=${u.n}&quiz=1`}>Quiz</Link>
                </div>
                {u.grammarIds.length > 0 && (
                  <div className="gram-list">
                    <p className="eyebrow">Grammatik dieser Einheit</p>
                    {u.grammarIds.map((g) => grammarById(g) && (
                      <Link key={g} className="gram-item" to={`/grammatik/${g}`}>
                        <span className="g-ico">📖</span>
                        <span><b>{grammarById(g)!.title}</b><small>{grammarById(g)!.summary}</small></span>
                        <span className={`g-score ${p.grammar[g] ? 'done' : ''}`}>{p.grammar[g] ? `${Math.round(p.grammar[g].best * 100)}%` : '›'}</span>
                      </Link>
                    ))}
                  </div>
                )}
                {ls.map(lessonCard)}
              </section>
            );
          })}
        </div>
      ) : (
        <>
          {list.length === 0 && <div className="card"><p>Für {lvl} sind noch keine Lektionen hinterlegt.</p></div>}
          <div className="path">{list.map(lessonCard)}</div>
        </>
      )}
    </>
  );
}
