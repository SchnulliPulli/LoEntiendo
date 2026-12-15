import { useState } from 'react';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { SpeakButton } from '../components/SpeakButton';
import { READINGS } from '../content/reading';
import { actions, useLevel, useProgress } from '../store';
import type { Level, ReadingText } from '../types';

export default function Reading() {
  const p = useProgress();
  const [lvl, setLvl] = useState<Level | 'all'>(useLevel());
  const [cur, setCur] = useState<ReadingText | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const [gloss, setGloss] = useState<string | null>(null);

  if (cur) {
    const renderPara = (t: string) => t.split(/(\s+)/).map((w, i) => {
      const key = w.toLowerCase().replace(/[.,;:!?¿¡"()]/g, '');
      const g = cur.glossary?.[key];
      return g ? <span key={i} className="gl" onClick={() => setGloss(`${key} = ${g}`)}>{w}</span> : w;
    });
    return (
      <>
        <p className="muted"><button className="chip" onClick={() => { setCur(null); setQuiz(false); setRes(null); setGloss(null); }}>← Texte</button></p>
        <h1>{cur.title} <span className="badge">{cur.level}</span></h1>
        {!quiz && !res && (
          <>
            <div className="card reading">{cur.paragraphs.map((t, i) => <p key={i}>{renderPara(t)} <SpeakButton text={t} /></p>)}</div>
            {gloss && <div className="toast">{gloss}</div>}
            <button className="btn primary" onClick={() => setQuiz(true)}>Fragen beantworten</button>
          </>
        )}
        {quiz && !res && <ExercisePlayer exercises={cur.questions} onFinish={({ correct, total }) => { const xp = Math.round(correct * 6) + 4; actions.addXp(xp, 'reading'); actions.finishReading(cur.id, correct / total); setRes({ correct, total, xp }); }} />}
        {res && <Result {...res} backTo="/lesen" backLabel="Weitere Texte" onRetry={() => { setRes(null); setQuiz(false); }} />}
      </>
    );
  }
  return (
    <>
      <h1>Lesen</h1>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <div className="list">
        {READINGS.filter((r) => lvl === 'all' || r.level === lvl).map((r) => (
          <button key={r.id} className="card row-item" onClick={() => setCur(r)}>
            <span className="badge">{r.level}</span><div><b>{r.title}</b><div className="muted">{r.paragraphs.join(' ').split(/\s+/).length} Wörter{p.reading[r.id] ? ` · ${Math.round(p.reading[r.id].best * 100)} %` : ''}</div></div><span>›</span>
          </button>
        ))}
      </div>
    </>
  );
}
