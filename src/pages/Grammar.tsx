import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { GrammarBody } from '../components/GrammarBody';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { CURRICULUM } from '../content/curriculum';
import { grammarById } from '../content/grammar';
import { actions, useLevel, useProgress, useT } from '../store';
import type { Level } from '../types';

export function GrammarList() {
  const p = useProgress();
  const t = useT();
  const [lvl, setLvl] = useState<Level | 'all'>(useLevel());
  const items = CURRICULUM.filter((c) => (lvl === 'all' || c.level === lvl) && grammarById(c.id));
  const done = items.filter((c) => p.grammar[c.id]).length;
  return (
    <>
      <div className="page-head"><h1>{t('Grammatik')}</h1><Link className="chip" to="/nachschlagen">🔍 {t('Nachschlagen')}</Link></div>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <p className="muted small">{done}/{items.length} {t('Themen geübt')}</p>
      <div className="list compact-list">
        {items.map((c) => {
          const s = p.grammar[c.id];
          return (
            <Link key={c.id} to={`/grammatik/${c.id}`} className="card row-item slim">
              <span className="badge">{c.level}</span>
              <div><b>{grammarById(c.id)!.title}</b><div className="muted small">{t(c.area)}</div></div>
              <span className={`g-score ${s ? 'done' : ''}`}>{s ? `${Math.round(s.best * 100)}%` : '›'}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

export function GrammarTopicPage() {
  const { id = '' } = useParams();
  const t = useT();
  const g = grammarById(id);
  const [mode, setMode] = useState<'read' | 'practice'>('read');
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const [run, setRun] = useState(0);
  if (!g) return <p>{t('Thema nicht gefunden.')} <Link to="/grammatik">{t('Zurück')}</Link></p>;
  const related = (g.related ?? []).map(grammarById).filter((x) => !!x);
  return (
    <>
      <p className="muted small"><Link to="/grammatik">← {t('Grammatik')}</Link></p>
      <h1 className="topic-title">{g.title} <span className="badge">{g.level}</span></h1>
      <p className="lead small">{g.summary}</p>
      <div className="tabs sticky-tabs">
        <button className={mode === 'read' ? 'on' : ''} onClick={() => setMode('read')}>📖 {t('Erklärung')}</button>
        <button className={mode === 'practice' ? 'on' : ''} onClick={() => { setMode('practice'); setRes(null); }}>✏️ {t('Üben')} ({g.exercises.length})</button>
      </div>
      {mode === 'read' ? (
        <>
          <div className="card"><GrammarBody sections={g.sections} compact /></div>
          <button className="btn primary wide" onClick={() => setMode('practice')}>{t('Jetzt üben')}</button>
          {related.length > 0 && <><p className="eyebrow mt">{t('Verwandte Themen')}</p><div className="row chips">{related.map((r) => <Link key={r.id} className="chip" to={`/grammatik/${r.id}`}>{r.title} <small className="muted">{r.level}</small></Link>)}</div></>}
        </>
      ) : !res ? (
        <ExercisePlayer key={run} exercises={g.exercises} grammarIds={[g.id]} onFinish={({ correct, total }) => {
          const xp = Math.round(correct * 4) + 4; actions.addXp(xp, 'grammar'); actions.finishGrammar(g.id, correct / total); setRes({ correct, total, xp });
        }} />
      ) : <Result {...res} backTo="/grammatik" backLabel="Zur Übersicht" onRetry={() => { setRes(null); setRun(run + 1); }} />}
    </>
  );
}
