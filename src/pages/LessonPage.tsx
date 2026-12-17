import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { canPretest, PreTest } from '../components/PreTest';
import { Result } from '../components/Result';
import { grammarById } from '../content/grammar';
import { lessonById } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { drawSet, fullPool, lessonVocab, SET_SIZE } from '../lib/pool';
import { warmups } from '../lib/review';
import { actions, getState, useT } from '../store';

export default function LessonPage() {
  const { id = '' } = useParams();
  const t = useT();
  const lesson = lessonById(id);
  const [run, setRun] = useState(0);
  const [pre, setPre] = useState<'ask' | 'done'>(() => { const st = getState(); const l = lessonById(id); return l && st.settings.pretest !== false && !st.lessons[l.id] && !st.mastery?.[`lesson:${l.id}`] && canPretest(fullPool(l.id, l.exercises)) ? 'ask' : 'done'; });
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  useEffect(() => { const st = getState(); const l = lessonById(id); setPre(l && st.settings.pretest !== false && !st.lessons[l.id] && !st.mastery?.[`lesson:${l.id}`] && canPretest(fullPool(l.id, l.exercises)) ? 'ask' : 'done'); setRes(null); }, [id]);
  // Aufwärmen: ein paar Aufgaben aus früher Gelerntem vorweg, damit es warm bleibt
  const warm = useMemo(() => (lesson && run >= 0 ? warmups(getState(), 4, `lesson:${id}`) : []), [id, run, lesson]);
  const warmIds = useMemo(() => new Set(warm.map((e) => e.id)), [warm]);
  const wc = useRef(0);
  const mine = useMemo(() => (lesson ? drawSet(fullPool(lesson.id, lesson.exercises), SET_SIZE, lessonVocab(lesson), getState().mastery?.[`lesson:${lesson.id}`]?.m) : []), [lesson, run]);
  const exs = useMemo(() => [...warm, ...mine], [warm, mine]);
  if (!lesson) return <p>{t('Lektion nicht gefunden.')} <Link to="/lernpfad">{t('Zurück')}</Link></p>;
  const vocab = VOCAB.filter((v) => lesson.vocabTopic && v.topic === lesson.vocabTopic && v.level === lesson.level);
  return (
    <>
      <p className="muted small lh-crumb"><Link to="/lernpfad">← {t('Kurs')}</Link></p>
      <h1 className="topic-title">{lesson.title} <span className="badge">{lesson.level}</span></h1>
      <p className="muted small lh-obj">🎯 {lesson.objective}</p>
      {pre === 'ask' ? (
        <PreTest pool={fullPool(lesson.id, lesson.exercises)} grammarIds={lesson.grammarIds} onRead={() => setPre('done')} onTestOut={(sc) => { actions.testOut(`lesson:${lesson.id}`, sc); actions.learnCards(vocab.map((v) => v.id)); setRes({ correct: Math.round(sc * 10), total: 10, xp: 8 }); setPre('done'); }} />
      ) : !res ? (
        <>
          {run === 0 && (lesson.grammarIds?.length || vocab.length) ? (
            <div className="lesson-intro">
              {lesson.grammarIds?.map((g) => grammarById(g) && <Link key={g} className="chip" to={`/grammatik/${g}`}>📖 {grammarById(g)!.title}</Link>)}
              {vocab.length > 0 && (
                <details className="chip-details"><summary className="chip">🧠 {t('{n} neue Wörter', { n: vocab.length })}</summary><p className="muted small">{vocab.map((v) => v.es).join(' · ')}</p></details>
              )}
            </div>
          ) : null}
          <ExercisePlayer key={run} source="Lektion" exercises={exs} grammarIds={lesson.grammarIds}
            onAnswer={(e, r) => { if (warmIds.has(e.id)) wc.current += r === 'correct' ? 1 : r === 'almost' ? 0.5 : 0; }}
            onFinish={({ correct: all, total: allTotal }) => {
            const correct = Math.max(0, all - wc.current), total = Math.max(1, allTotal - warm.length);
            wc.current = 0;
            const xp = Math.round(correct * 5) + 5 + Math.round(all - correct);
            actions.addXp(xp, 'grammar'); actions.finishLesson(lesson.id, Math.min(1, correct / total));
            actions.learnCards(vocab.map((v) => v.id));
            setRes({ correct, total, xp });
          }} />
        </>
      ) : <Result {...res} backTo="/lernpfad" backLabel="Zum Lernpfad" onRetry={() => { setRes(null); setRun(run + 1); }} />}
    </>
  );
}
