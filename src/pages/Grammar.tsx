import { useEffect, useMemo, useRef, useState } from 'react';
import { drawSet, fullPool, SET_SIZE } from '../lib/pool';
import { warmups } from '../lib/review';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { canPretest, PreTest } from '../components/PreTest';
import { GrammarBody } from '../components/GrammarBody';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { CURRICULUM } from '../content/curriculum';
import { grammarById } from '../content/grammar';
import { actions, getState, useLevel, useProgress, useT } from '../store';
import type { Level } from '../types';
import { GUIDE } from '../content/guide';
import { GRAMMAR_PATH, pathInfo } from '../lib/sequence';

export function GrammarList() {
  const p = useProgress();
  const t = useT();
  const [lvl, setLvl] = useState<Level | 'all'>(useLevel());
  const steps = GRAMMAR_PATH.filter((s) => lvl === 'all' || s.level === lvl);
  const done = steps.filter((s) => p.grammar[s.id]).length;
  const area = (id: string) => CURRICULUM.find((c) => c.id === id)?.area;
  const groups: { key: string; level: Level; unit: number; title: string; items: typeof steps }[] = [];
  steps.forEach((s) => { const key = `${s.level}-${s.unit}`; const g = groups.find((x) => x.key === key); if (g) g.items.push(s); else groups.push({ key, level: s.level, unit: s.unit, title: s.unitTitle, items: [s] }); });
  const firstOpen = steps.find((s) => !p.grammar[s.id])?.id;
  return (
    <>
      <div className="page-head"><h1>{t('Grammatik')}</h1><Link className="chip" to="/nachschlagen">🔍 {t('Nachschlagen')}</Link></div>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <p className="muted small">{done}/{steps.length} {t('Themen geübt')} · {t('in der Reihenfolge deines Lernplans')}</p>
      <div className="gpath">
        {groups.map((g) => (
          <section key={g.key} className="gpath-unit">
            <p className="gpath-head"><span className="badge">{g.level}</span> {t('Einheit')} {g.unit} · {t(g.title)}</p>
            {g.items.map((s) => {
              const sc = p.grammar[s.id];
              return (
                <Link key={s.id} to={`/grammatik/${s.id}`} className={`gpath-item ${sc ? 'done' : ''} ${s.id === firstOpen ? 'next' : ''}`}>
                  <span className="gpath-dot">{sc ? '✓' : s.id === firstOpen ? '▶' : ''}</span>
                  <span className="gpath-body"><b>{s.topic.title}</b><small className="muted">{area(s.id) ? t(area(s.id)!) : ''}{GUIDE[s.id] ? ` · ${GUIDE[s.id].why.replace(/^Damit du /, '… ').slice(0, 90)}${GUIDE[s.id].why.length > 90 ? '…' : ''}` : ''}</small></span>
                  <span className={`g-score ${sc ? 'done' : ''}`}>{sc ? `${Math.round(sc.best * 100)}%` : '›'}</span>
                </Link>
              );
            })}
          </section>
        ))}
      </div>
    </>
  );
}

export function GrammarTopicPage() { const { id = '' } = useParams(); return <GrammarTopic id={id} />; }

/** onDone: eingebettet in die Tagesrunde – ohne Navigation, meldet das Ergebnis statt es anzuzeigen */
export function GrammarTopic({ id, onDone, size = SET_SIZE }: { id: string; onDone?: (r: { correct: number; total: number }) => void; size?: number }) {
  const t = useT();
  const g = grammarById(id);
  const [mode, setMode] = useState<'read' | 'practice' | 'pretest'>('read');
  const [pre, setPre] = useState<{ correct: number; total: number } | null>(null);
  const [tested, setTested] = useState(false);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const [run, setRun] = useState(0);
  const [sp] = useSearchParams();
  const direct = !onDone && sp.get('ueben') === '1'; // von der Prüfungsauswertung: ohne Vortest, bekannte Themen gleich üben
  const set = useMemo(() => (g ? drawSet(fullPool(g.id, g.exercises), size, [], getState().mastery?.[`grammar:${g.id}`]?.m) : []), [g, run]);
  useEffect(() => {
    const st = getState();
    if (direct && g) { setMode(st.grammar[g.id] || st.mastery?.[`grammar:${g.id}`] ? 'practice' : 'read'); setRes(null); setPre(null); setTested(false); return; }
    const eligible = !!g && st.settings.pretest !== false && !st.grammar[g.id] && !st.mastery?.[`grammar:${g.id}`] && canPretest(fullPool(g.id, g.exercises));
    setMode(eligible ? 'pretest' : 'read'); setRes(null); setPre(null); setTested(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  const warm = useMemo(() => (g && !onDone && !direct ? warmups(getState(), 3, `grammar:${g.id}`) : []), [g, run]);
  const warmIds = useMemo(() => new Set(warm.map((e) => e.id)), [warm]);
  const wc = useRef(0);
  if (!g) return <p>{t('Thema nicht gefunden.')} <Link to="/grammatik">{t('Zurück')}</Link></p>;
  const related = (g.related ?? []).map(grammarById).filter((x) => !!x);
  const info = pathInfo(g.id);
  const guide = GUIDE[g.id];
  return (
    <>
      {!onDone && <p className="muted small crumbs"><Link to="/grammatik">← {t('Grammatik')}</Link>{info && <> · {info.step.level} · {t('Einheit')} {info.step.unit}: {t(info.step.unitTitle)} · {t('Thema {n} von {m}', { n: info.step.k, m: info.step.of })}</>}</p>}
      <h1 className="topic-title">{g.title} <span className="badge">{g.level}</span></h1>
      <p className="lead small">{g.summary}</p>
      <div className="tabs sticky-tabs">
        <button className={mode === 'read' ? 'on' : ''} onClick={() => setMode('read')}>📖 {t('Erklärung')}</button>
        <button className={mode === 'practice' ? 'on' : ''} onClick={() => { setMode('practice'); setRes(null); }}>✏️ {t('Üben')} ({fullPool(g.id, g.exercises).length})</button>
      </div>
      {mode === 'pretest' ? (
        <PreTest pool={fullPool(g.id, g.exercises)} grammarIds={[g.id]} onRead={(s) => { setPre(s ?? null); setMode('read'); }} onTestOut={(sc) => { actions.testOut(`grammar:${g.id}`, sc); if (onDone) { onDone({ correct: sc, total: 1 }); return; } setTested(true); setMode('read'); }} />
      ) : mode === 'read' ? (
        <>
          {tested && <div className="guide-why"><b>✓ {t('Als gelernt übernommen')}</b> <span>{t('Du kannst die Erklärung trotzdem lesen oder gleich weitergehen.')}</span></div>}
          {pre && !tested && <div className="guide-why"><b>🧪 {t('Dein Vortest')}: {Math.round(pre.correct)}/{pre.total}</b> <span>{t('Lies jetzt gezielt: Wo lagst du daneben?')}</span></div>}
          {guide && <div className="guide-why"><b>🎯 {t('Wozu?')}</b> <span>{guide.why}</span></div>}
          {!onDone && info?.prev && <p className="guide-builds muted small">🧱 {t('Baut auf')}: <Link to={`/grammatik/${info.prev.id}`}>{info.prev.topic.title}</Link></p>}
          <div className="card"><GrammarBody sections={g.sections} compact /></div>
          {guide && <div className="guide-rule"><b>💡 {t('Merksatz')}</b><p>{guide.rule}</p></div>}
          {guide?.pitfalls && guide.pitfalls.length > 0 && (
            <div className="guide-pit">
              <b>⚠️ {t('Typische Fehler')}</b>
              {guide.pitfalls.map(([bad, good, why], k) => <p key={k}><s>✗ {bad}</s> <span className="ok">✓ {good}</span> <small className="muted">{why}</small></p>)}
            </div>
          )}
          <button className="btn primary wide" onClick={() => setMode('practice')}>{t('Jetzt üben')}</button>
          {!onDone && info && (
            <nav className="guide-nav" aria-label={t('Lernweg')}>
              {info.prev ? <Link to={`/grammatik/${info.prev.id}`} className="gn prev"><small>← {t('Vorher')}</small><b>{info.prev.topic.title}</b></Link> : <span />}
              {info.next && <Link to={`/grammatik/${info.next.id}`} className="gn next"><small>{t('Als Nächstes')} →</small><b>{info.next.topic.title}</b><small className="muted">{info.next.level !== info.step.level ? `${info.next.level} · ` : ''}{t('Einheit')} {info.next.unit}</small></Link>}
            </nav>
          )}
          {!onDone && related.length > 0 && <><p className="eyebrow mt">{t('Verwandte Themen')}</p><div className="row chips">{related.map((r) => <Link key={r.id} className="chip" to={`/grammatik/${r.id}`}>{r.title} <small className="muted">{r.level}</small></Link>)}</div></>}
        </>
      ) : !res ? (
        <ExercisePlayer key={run} source="Grammatik" exercises={[...warm, ...set]} grammarIds={[g.id]}
          onAnswer={(e, r) => { if (warmIds.has(e.id)) wc.current += r === 'correct' ? 1 : r === 'almost' ? 0.5 : 0; }}
          onFinish={({ correct: all, total: allTotal }) => {
          const correct = Math.max(0, all - wc.current), total = Math.max(1, allTotal - warm.length); wc.current = 0;
          const xp = Math.round(correct * 4) + 4; actions.addXp(xp, 'grammar'); actions.finishGrammar(g.id, Math.min(1, correct / total)); if (onDone) onDone({ correct, total }); else setRes({ correct, total, xp });
        }} />
      ) : (
        <>
          <Result {...res} backTo={direct ? '/pruefungen?auswertung=1' : '/grammatik'} backLabel={direct ? 'Zur Auswertung' : 'Zur Übersicht'} onRetry={() => { setRes(null); setRun(run + 1); }} />
          {info?.next && <Link className="card guide-next" to={`/grammatik/${info.next.id}`} onClick={() => { setMode('read'); setRes(null); }}><small>🧭 {t('Weiter auf deinem Lernweg')}</small><b>{info.next.topic.title}</b></Link>}
        </>
      )}
    </>
  );
}
