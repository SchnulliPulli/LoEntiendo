import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { Result } from '../components/Result';
import { grammarById } from '../content/grammar';
import { lessonById } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { actions, useT } from '../store';

export default function LessonPage() {
  const { id = '' } = useParams();
  const t = useT();
  const lesson = lessonById(id);
  const [run, setRun] = useState(0);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  if (!lesson) return <p>{t('Lektion nicht gefunden.')} <Link to="/lernpfad">{t('Zurück')}</Link></p>;
  const vocab = VOCAB.filter((v) => lesson.vocabTopic && v.topic === lesson.vocabTopic && v.level === lesson.level);
  return (
    <>
      <p className="muted small lh-crumb"><Link to="/lernpfad">← {t('Kurs')}</Link></p>
      <h1 className="topic-title">{lesson.title} <span className="badge">{lesson.level}</span></h1>
      <p className="muted small lh-obj">🎯 {lesson.objective}</p>
      {!res ? (
        <>
          {run === 0 && (lesson.grammarIds?.length || vocab.length) ? (
            <div className="lesson-intro">
              {lesson.grammarIds?.map((g) => grammarById(g) && <Link key={g} className="chip" to={`/grammatik/${g}`}>📖 {grammarById(g)!.title}</Link>)}
              {vocab.length > 0 && (
                <details className="chip-details"><summary className="chip">🧠 {t('{n} neue Wörter', { n: vocab.length })}</summary><p className="muted small">{vocab.map((v) => v.es).join(' · ')}</p></details>
              )}
            </div>
          ) : null}
          <ExercisePlayer key={run} source="Lektion" exercises={lesson.exercises} grammarIds={lesson.grammarIds} onFinish={({ correct, total }) => {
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
