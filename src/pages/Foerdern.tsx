import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { GrammarBody } from '../components/GrammarBody';
import { Result } from '../components/Result';
import { GUIDE } from '../content/guide';
import { grammarById } from '../content/grammar';
import { lessonById } from '../content/lessons';
import { retrievability, strength, topicHref, topicTitle } from '../lib/mastery';
import { drawSet, fullPool } from '../lib/pool';
import { actions, getState, useProgress, useT } from '../store';

/** Förder-Lektion: Regel kurz noch einmal, dann gezielt leichtere → schwerere Aufgaben zu einem schwachen Thema */
export default function Foerdern() {
  const [sp] = useSearchParams();
  const key = sp.get('key') ?? '';
  const [kind, id] = key.split(':');
  const t = useT();
  const p = useProgress();
  const lesson = kind === 'lesson' ? lessonById(id) : undefined;
  const g = kind === 'grammar' ? grammarById(id) : undefined;
  const [run, setRun] = useState(0);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const [started, setStarted] = useState(false);
  const m = p.mastery?.[key];
  const set = useMemo(() => {
    const base = g ? g.exercises : lesson?.exercises ?? [];
    return drawSet(fullPool(id, base).filter((e) => e.type !== 'speak'), 12, [], m ? Math.min(0.45, m.m) : 0.3);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, run]);
  if (!g && !lesson) return <p>{t('Thema nicht gefunden.')} <Link to="/mein-weg">{t('Zurück')}</Link></p>;
  const guide = g ? GUIDE[g.id] : undefined;
  const gids = g ? [g.id] : lesson?.grammarIds ?? [];
  return (
    <>
      <p className="muted small crumbs"><Link to="/lernpfad">← {t('Kurs')}</Link></p>
      <h1 className="topic-title"><span className="h1-ico" aria-hidden>🩹</span> {t('Förder-Lektion')}: {topicTitle(key)}</h1>
      {m && <p className="lead small">{t('Sicherheit {a} %, Gedächtnis {b} % – hier lohnt sich eine gezielte Runde.', { a: Math.round(strength(m) * 100), b: Math.round(retrievability(m) * 100) })}</p>}
      {!started && !res ? (
        <>
          <div className="card">
            {g ? <><p>{g.summary}</p><GrammarBody sections={g.sections.slice(0, 1)} compact /></> : <p>🎯 {lesson!.objective}</p>}
            {gids.length > 0 && !g && gids.map((x) => grammarById(x) && <p key={x}><Link className="chip" to={`/grammatik/${x}`}>📖 {grammarById(x)!.title}</Link></p>)}
          </div>
          {guide && <div className="guide-rule"><b>💡 {t('Merksatz')}</b><p>{guide.rule}</p></div>}
          {guide?.pitfalls && guide.pitfalls.length > 0 && (
            <div className="guide-pit"><b>⚠️ {t('Typische Fehler')}</b>
              {guide.pitfalls.map(([bad, good, why], k) => <p key={k}><s>✗ {bad}</s> <span className="ok">✓ {good}</span> <small className="muted">{why}</small></p>)}</div>
          )}
          <button className="btn primary wide" onClick={() => setStarted(true)}>▶ {t('Förderrunde starten')}</button>
          <p className="muted small center"><Link to={topicHref(key)}>{t('Komplette Erklärung öffnen')}</Link></p>
        </>
      ) : !res ? (
        <ExercisePlayer key={run} source={g ? 'Grammatik' : 'Lektion'} exercises={set} grammarIds={gids}
          onFinish={({ correct, total }) => { const xp = Math.round(correct * 4) + 4; actions.addXp(xp, 'grammar'); setRes({ correct, total, xp }); }} />
      ) : (
        <>
          <Result {...res} backTo="/mein-weg" backLabel="Zu Mein Weg" onRetry={() => { setRes(null); setRun(run + 1); }} />
          <p className="muted small center">{getState().mastery?.[key] ? t('Neue Sicherheit: {a} %', { a: Math.round(getState().mastery![key].m * 100) }) : ''}</p>
        </>
      )}
    </>
  );
}
