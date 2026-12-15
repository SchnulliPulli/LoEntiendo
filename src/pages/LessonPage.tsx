import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { Result } from '../components/Result';
import { grammarById } from '../content/grammar';
import { lessonById } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { actions } from '../store';

export default function LessonPage() {
  const { id = '' } = useParams();
  const lesson = lessonById(id);
  const [run, setRun] = useState(0);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  if (!lesson) return <p>Lektion nicht gefunden. <Link to="/lernpfad">Zurück</Link></p>;
  const vocab = VOCAB.filter((v) => lesson.vocabTopic && v.topic === lesson.vocabTopic && v.level === lesson.level);
  return (
    <>
      <p className="muted"><Link to="/lernpfad">← Lernpfad</Link></p>
      <h1>{lesson.title} <span className="badge">{lesson.level}</span></h1>
      <p className="muted">🎯 {lesson.objective}</p>
      {!res ? (
        <>
          {run === 0 && (lesson.grammarIds?.length || vocab.length) ? (
            <div className="card">
              {lesson.grammarIds?.map((g) => grammarById(g) && <p key={g}>📖 <Link to={`/grammatik/${g}`}>{grammarById(g)!.title}</Link></p>)}
              {vocab.length > 0 && <p>🧠 Neue Wörter: {vocab.map((v) => v.es).join(', ')}</p>}
            </div>
          ) : null}
          <ExercisePlayer key={run} exercises={lesson.exercises} onFinish={({ correct, total }) => {
            const xp = Math.round(correct * 5) + 5;
            actions.addXp(xp, 'grammar'); actions.finishLesson(lesson.id, correct / total);
            actions.learnCards(vocab.map((v) => v.id));
            setRes({ correct, total, xp });
          }} />
        </>
      ) : <Result {...res} backTo="/lernpfad" backLabel="Zum Lernpfad" onRetry={() => { setRes(null); setRun(run + 1); }} />}
    </>
  );
}
