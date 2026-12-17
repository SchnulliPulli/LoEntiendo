import { useMemo, useState } from 'react';
import { shuffle } from '../lib/normalize';
import { useT } from '../store';
import type { Exercise } from '../types';
import { ExercisePlayer } from './ExercisePlayer';

const N = 4;
/** Eignung: genug Auswahl-/Lückenaufgaben für einen Vortest */
export const pretestPool = (pool: Exercise[]) => pool.filter((e) => e.type === 'choice' || e.type === 'gap' || e.type === 'translate');
export const canPretest = (pool: Exercise[]) => pretestPool(pool).length >= N + 2;

/**
 * Abrufen vor Erklären: Erst selbst probieren, dann lesen. Auch falsche Versuche bereiten das Lernen vor (Vortest-Effekt).
 * Sitzt schon alles (≥ 75 %), kann das Thema übersprungen werden („Testen statt lernen“).
 */
export function PreTest({ pool, onRead, onTestOut, grammarIds }: { pool: Exercise[]; onRead: (score?: { correct: number; total: number }) => void; onTestOut: (score: number) => void; grammarIds?: string[] }) {
  const t = useT();
  const [phase, setPhase] = useState<'intro' | 'run' | 'result'>('intro');
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const pick = useMemo(() => {
    const ps = shuffle(pretestPool(pool));
    const ch = ps.filter((e) => e.type === 'choice').slice(0, 2), rest = ps.filter((e) => !ch.includes(e as never)).slice(0, N - ch.length);
    return shuffle([...ch, ...rest]);
  }, [pool]);
  if (phase === 'run') {
    return <ExercisePlayer source="Vortest" track={false} exercises={pick} grammarIds={grammarIds} noHelp onFinish={({ correct, total }) => { setScore({ correct, total }); setPhase('result'); }} />;
  }
  if (phase === 'result') {
    const ratio = score.total ? score.correct / score.total : 0;
    return ratio >= 0.75 ? (
      <div className="card pretest center">
        <h2>✨ {t('Das kannst du schon!')}</h2>
        <p>{t('Vortest: {c} von {n} richtig.', { c: Math.round(score.correct), n: score.total })} {t('Du kannst das Thema als gelernt übernehmen und direkt weitergehen.')}</p>
        <button className="btn primary wide" onClick={() => onTestOut(ratio)}>✓ {t('Als gelernt übernehmen')}</button>
        <button className="btn wide" onClick={() => onRead(score)}>{t('Trotzdem die Erklärung lesen')}</button>
      </div>
    ) : (
      <div className="card pretest center">
        <h2>🧠 {t('Guter Start!')}</h2>
        <p>{t('Vortest: {c} von {n} richtig.', { c: Math.round(score.correct), n: score.total })} {t('Genau dafür ist die Erklärung da – dein Gehirn ist jetzt bereit, die Regel zu behalten.')}</p>
        <button className="btn primary wide" onClick={() => onRead(score)}>📖 {t('Erklärung lesen')}</button>
      </div>
    );
  }
  return (
    <div className="card pretest">
      <h2>🧪 {t('Erst selbst probieren')}</h2>
      <p>{t('{n} kurze Fragen, bevor du etwas liest. Raten ist ausdrücklich erlaubt: Wer sich vorher selbst abfragt, behält die Erklärung nachweislich besser. Sitzt schon alles, überspringst du das Thema.', { n: N })}</p>
      <button className="btn primary wide" onClick={() => setPhase('run')}>▶ {t('Vortest starten')} (~1 {t('Min.')})</button>
      <button className="btn ghost wide" onClick={() => onRead()}>{t('Direkt zur Erklärung')}</button>
    </div>
  );
}
