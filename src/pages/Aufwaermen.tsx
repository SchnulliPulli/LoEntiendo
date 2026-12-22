import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { Result } from '../components/Result';
import { reviewSet } from '../lib/review';
import { todayKey } from '../lib/xp';
import { actions, getState, useT } from '../store';

/** Tages-Aufwärmen: 6 Abruf-Fragen quer durch alles Gelernte, gewichtet nach deinen schwächsten Themen (Retrieval Practice, ~2 Min.) */
export default function Aufwaermen() {
  const t = useT();
  const [run, setRun] = useState(0);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const set = useMemo(() => reviewSet(getState(), null, 6), [run]);
  if (!set.length) return <div className="card center"><p>{t('Du hast noch nichts abgeschlossen. Mach zuerst eine Lektion oder ein Grammatikthema – dann erscheint es hier.')}</p><Link className="btn primary" to="/lernpfad">{t('Zum Kurs')}</Link></div>;
  return (
    <>
      <div className="page-head"><h1><span className="h1-ico" aria-hidden>☀️</span> {t('Aufwärmen')}</h1></div>
      {!res ? (
        <ExercisePlayer key={run} source="Wiederholung" exercises={set}
          onFinish={({ correct, total }) => { const xp = Math.round(correct * 3) + 4; actions.addXp(xp, 'grammar'); actions.setSettings({ warmupDay: todayKey() }); setRes({ correct, total, xp }); }} />
      ) : <Result {...res} backTo="/" backLabel="Zur Startseite" onRetry={() => { setRes(null); setRun(run + 1); }} />}
    </>
  );
}
