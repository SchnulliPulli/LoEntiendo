import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { CURRICULUM } from '../content/curriculum';
import { GRAMMAR, grammarById } from '../content/grammar';
import { Md } from '../lib/markdown';
import { SpeakButton } from '../components/SpeakButton';
import { actions, useLevel, useProgress } from '../store';
import type { Level } from '../types';

export function GrammarList() {
  const p = useProgress();
  const [lvl, setLvl] = useState<Level | 'all'>(useLevel());
  const items = CURRICULUM.filter((c) => lvl === 'all' || c.level === lvl);
  const ready = GRAMMAR.length;
  return (
    <>
      <h1>Grammatik</h1>
      <p className="muted">{ready} von {CURRICULUM.length} Themen verfügbar – der Rest ist im Lehrplan vorgesehen.</p>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <div className="list">
        {items.map((c) => {
          const g = grammarById(c.id);
          const s = p.grammar[c.id];
          const inner = (<><span className="badge">{c.level}</span><div><b>{c.title}</b><div className="muted">{c.area}{s ? ` · ${Math.round(s.best * 100)} %` : ''}</div></div><span>{g ? '›' : '⏳'}</span></>);
          return g ? <Link key={c.id} to={`/grammatik/${c.id}`} className="card row-item">{inner}</Link>
            : <div key={c.id} className="card row-item disabled" title="Material folgt">{inner}</div>;
        })}
      </div>
    </>
  );
}

export function GrammarTopicPage() {
  const { id = '' } = useParams();
  const g = grammarById(id);
  const [mode, setMode] = useState<'read' | 'practice'>('read');
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const [run, setRun] = useState(0);
  if (!g) return <p>Thema nicht gefunden. <Link to="/grammatik">Zurück</Link></p>;
  return (
    <>
      <p className="muted"><Link to="/grammatik">← Grammatik</Link></p>
      <h1>{g.title} <span className="badge">{g.level}</span></h1>
      <p className="lead">{g.summary}</p>
      <div className="tabs"><button className={mode === 'read' ? 'on' : ''} onClick={() => setMode('read')}>Erklärung</button><button className={mode === 'practice' ? 'on' : ''} onClick={() => { setMode('practice'); setRes(null); }}>Üben ({g.exercises.length})</button></div>
      {mode === 'read' ? (
        <>
          {g.sections.map((s, i) => (
            <section key={i} className="card">
              <h2>{s.heading}</h2>
              <Md text={s.body} />
              {s.table && (
                <div className="tablewrap"><table><thead><tr>{s.table.head.map((h, k) => <th key={k}>{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
              )}
              {s.examples?.map((e, k) => <p key={k} className="example"><SpeakButton text={e.es} /> <b>{e.es}</b><br /><span className="muted">{e.de}</span></p>)}
            </section>
          ))}
          <button className="btn primary" onClick={() => setMode('practice')}>Jetzt üben</button>
        </>
      ) : !res ? (
        <ExercisePlayer key={run} exercises={g.exercises} onFinish={({ correct, total }) => {
          const xp = Math.round(correct * 4) + 4; actions.addXp(xp, 'grammar'); actions.finishGrammar(g.id, correct / total); setRes({ correct, total, xp });
        }} />
      ) : <Result {...res} backTo="/grammatik" backLabel="Zur Übersicht" onRetry={() => { setRes(null); setRun(run + 1); }} />}
    </>
  );
}
