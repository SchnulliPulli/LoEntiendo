import '../content/vocab/examples';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { learnedTopics, reviewSet, type Topic } from '../lib/review';
import { strength } from '../lib/mastery';
import { actions, useProgress, useT } from '../store';
import { LEVELS, type Exercise, type Level } from '../types';

const ICON = { lesson: '🗺️', grammar: '📖', vocab: '🧠' } as const;

/** Wiederholungsmodus: alle gelernten Themen, frei auswählbar – Runde für Runde, solange du willst */
export default function Review() {
  const p = useProgress();
  const t = useT();
  const [sp] = useSearchParams();
  const topics = useMemo(() => learnedTopics(p), [p]);
  const sc = (x: Topic) => { const m = p.mastery?.[x.key]; return m ? strength(m) : x.best; };
  const lvParam = sp.get('level') as Level | null;
  const upto = Number(sp.get('upto') ?? 0);
  const focus = (sp.get('focus') ?? '').split(',').filter(Boolean);
  const preset = useMemo(() => {
    const f = topics.filter((x) => focus.includes(x.key)).map((x) => x.key);
    if (f.length) return f;
    if (!lvParam) return topics.map((x) => x.key);
    const li = LEVELS.indexOf(lvParam);
    return topics.filter((x) => LEVELS.indexOf(x.level) < li || (x.level === lvParam && (!upto || x.unit <= upto))).map((x) => x.key);
  }, [topics, lvParam, upto]);
  const [sel, setSel] = useState<string[]>(preset);
  const [size, setSize] = useState(15);
  const [openLv, setOpenLv] = useState<string[]>([]);
  const [set, setSet] = useState<Exercise[] | null>(null);
  const [round, setRound] = useState(0);
  const [tally, setTally] = useState({ correct: 0, total: 0 });
  const used = useMemo(() => ({ ids: [] as string[] }), []);

  const go = () => {
    const keys = sel.length ? sel : null;
    const s = reviewSet(p, keys, size, used.ids.slice(-60));
    used.ids.push(...s.map((e) => e.id));
    setSet(s.length ? s : null); setRound((r) => r + 1);
  };
  const toggle = (k: string) => setSel(sel.includes(k) ? sel.filter((x) => x !== k) : [...sel, k]);
  const byLevel = LEVELS.map((l) => [l, topics.filter((x) => x.level === l)] as const).filter(([, a]) => a.length);

  if (set) {
    return (
      <ExercisePlayer key={round} source="Wiederholung" exercises={set}
        topLead={<button type="button" className="chip" onClick={() => setSet(null)} aria-label={t('Beenden')} title={t('Beenden')}>←</button>}
        topInfo={<>R{round} · {Math.round(tally.correct)}/{tally.total}</>}
        onFinish={({ correct, total }) => {
          actions.addXp(Math.round(correct * 3) + 3, 'grammar');
          actions.setSettings({ lastReviewAt: Date.now() });
          setTally((s) => ({ correct: s.correct + correct, total: s.total + total }));
          go();
        }} />
    );
  }

  return (
    <>
      <div className="page-head"><h1><span className="h1-ico" aria-hidden>🔁</span> {t('Wiederholen')}</h1></div>
      <p className="lead">{t('Alles, was du schon gelernt hast – immer wieder neu gemischt, damit es warm bleibt. Schwächere Themen kommen öfter dran.')}</p>
      {topics.length === 0 ? (
        <div className="card center"><p>{t('Du hast noch nichts abgeschlossen. Mach zuerst eine Lektion oder ein Grammatikthema – dann erscheint es hier.')}</p><Link className="btn primary" to="/lernpfad">{t('Zum Kurs')}</Link></div>
      ) : (
        <>
          <div className="card rv-top">
            <div className="row tight">
              <button type="button" className="chip" onClick={() => setSel(topics.map((x) => x.key))}>{t('Alles')}</button>
              <button type="button" className="chip" onClick={() => setSel(topics.filter((x) => { const m = p.mastery?.[x.key]; return m ? strength(m) < 0.75 : x.best < 0.85; }).map((x) => x.key))}>{t('Nur Schwächeres')}</button>
              <button type="button" className="chip" onClick={() => setSel([])}>{t('Nichts')}</button>
              <span className="muted small">{sel.length}/{topics.length} {t('Themen')}</span>
            </div>
            <label className="rv-size">{t('Aufgaben pro Runde')}
              <select value={size} onChange={(e) => setSize(+e.target.value)}>{[10, 15, 25, 40].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
            <button type="button" className="btn primary wide" disabled={!sel.length} onClick={go}>▶ {t('Wiederholung starten')}</button>
          </div>
          {byLevel.map(([l, arr]) => (
            <details key={l} className="rv-level" open={openLv.includes(l)} onToggle={(e) => { const o = e.currentTarget.open; setOpenLv((x) => (o === x.includes(l) ? x : o ? [...x, l] : x.filter((y) => y !== l))); }}>
              <summary><b>{l}</b> <span className="muted small">{arr.filter((x) => sel.includes(x.key)).length}/{arr.length} {t('Themen')}</span> <button type="button" className="chip sm" onClick={(ev) => { ev.preventDefault(); const ks = arr.map((x) => x.key); setSel(ks.every((k) => sel.includes(k)) ? sel.filter((k) => !ks.includes(k)) : [...new Set([...sel, ...ks])]); }}>{arr.every((x) => sel.includes(x.key)) ? t('Nichts') : t('Alles')}</button></summary>
              <div className="rv-list">
                {arr.map((x: Topic) => (
                  <label key={x.key} className={`card rv-item${sel.includes(x.key) ? ' on' : ''}`}>
                    <input type="checkbox" checked={sel.includes(x.key)} onChange={() => toggle(x.key)} />
                    <span className="rv-ico">{ICON[x.kind]}</span>
                    <span className="rv-t"><b>{x.title}</b><small>{x.kind === 'vocab' ? `${x.n} ${t('Wörter')}` : `${x.n} ${t('Aufgaben')}`}{x.unit ? ` · ${t('Einheit')} ${x.unit}` : ''}</small></span>
                    <span className={`g-score ${sc(x) >= 0.85 ? 'done' : ''}`}>{Math.round(sc(x) * 100)}%</span>
                  </label>
                ))}
              </div>
            </details>
          ))}
        </>
      )}
    </>
  );
}
