import '../content/vocab/examples';
import { ExampleLine } from '../components/ExampleLine';
import { dueIds as dueCardIds, twinsOf } from '../lib/twins';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { Result } from '../components/Result';
import { buildVocabQuiz } from '../lib/quiz';
import { LevelTabs } from '../components/LevelTabs';
import { SpeakButton } from '../components/SpeakButton';
import { VOCAB, unitsOf, vocabById } from '../content/vocab';
import { previewInterval, type Grade } from '../lib/srs';
import { actions, useLevel, useProgress } from '../store';
import { newCard } from '../lib/srs';
import { LEVELS, type Exercise, type Level } from '../types';
import { tr } from '../lib/i18n';

export default function Vocab() {
  const p = useProgress();
  const [sp] = useSearchParams();
  const qLevel = sp.get('level') as Level | null;
  const qUnit = sp.get('unit');
  const mine = useLevel();
  const [lvl, setLvl] = useState<Level | 'all'>(qLevel && LEVELS.includes(qLevel) ? qLevel : mine);
  const [q, setQ] = useState('');
  const [unit, setUnit] = useState<number | 'all'>(qUnit ? +qUnit : p.settings.courseUnit && lvl === mine ? p.settings.courseUnit : 'all');
  const [quiz, setQuiz] = useState<Exercise[] | null>(null);
  const [quizRes, setQuizRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const [topic, setTopic] = useState('all');
  const [view, setViewS] = useState<'list' | 'cards'>(() => (localStorage.getItem('loentiendo:vview') === 'cards' ? 'cards' : 'list'));
  const setView = (v: 'list' | 'cards') => { localStorage.setItem('loentiendo:vview', v); setViewS(v); };
  const [showEx, setShowExS] = useState(() => localStorage.getItem('loentiendo:vex') === '1');
  const setShowEx = (on: boolean) => { localStorage.setItem('loentiendo:vex', on ? '1' : '0'); setShowExS(on); };
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const [limit, setLimit] = useState(60);
  const [session, setSession] = useState<string[] | null>(null);
  const units = lvl === 'all' ? [] : unitsOf(lvl);
  const base = useMemo(() => VOCAB.filter((v) => (lvl === 'all' || v.level === lvl) && (unit === 'all' || v.units?.includes(unit))), [lvl, unit]);
  const topics = useMemo(() => [...new Set(base.map((v) => v.topic))].sort(), [base]);
  const list = useMemo(() => base.filter((v) => (topic === 'all' || v.topic === topic) && (!q || (v.es + ' ' + v.de).toLowerCase().includes(q.toLowerCase()))), [base, topic, q]);
  const dueIds = dueCardIds(p);
  const unseen = list.filter((v) => !p.cards[v.id]);

  const startQuiz = () => { setQuizRes(null); setQuiz(buildVocabQuiz(list, 10)); };
  if (quiz && !quizRes) return (<><p className="muted"><button className="chip" onClick={() => setQuiz(null)}>{tr('← Abbrechen')}</button></p>
    <ExercisePlayer source="Vokabeln" exercises={quiz} onFinish={({ correct, total }) => { const xp = Math.round(correct * 3) + 2; actions.addXp(xp, 'vocab'); setQuizRes({ correct, total, xp }); }} /></>);
  if (quiz && quizRes) return <Result {...quizRes} backTo="/wortschatz" backLabel="Zum Wortschatz" onRetry={startQuiz} />;
  if (session) return <Review ids={session} onDone={() => setSession(null)} />;
  return (
    <div className="vp">
      <h1>{tr('Wortschatz')}</h1>
      <div className="row">
        <button className="btn primary" disabled={!dueIds.length} onClick={() => setSession(dueIds.slice(0, 20))}>{tr('Wiederholen (')}{dueIds.length})</button>
      </div>
      <LevelTabs all value={lvl} onChange={(l) => { setLvl(l); setUnit('all'); setTopic('all'); setLimit(60); }} />
      {units.length > 0 && (
        <div className="tabs" role="tablist" aria-label={tr('Einheit')}>
          <button className={unit === 'all' ? 'on' : ''} onClick={() => { setUnit('all'); setTopic('all'); setLimit(60); }}>{tr('Alle Einheiten')}</button>
          {units.map((u) => <button key={u} className={unit === u ? 'on' : ''} onClick={() => { setUnit(u); setTopic('all'); setLimit(60); }}>U{u}</button>)}
        </div>
      )}
      <div className="row">
        <input className="input" style={{ flex: 2, minWidth: 140 }} placeholder={tr('Suchen (Spanisch oder Deutsch)…')} value={q} onChange={(e) => { setQ(e.target.value); setLimit(60); }} />
        <select className="input" style={{ flex: 1, minWidth: 140 }} aria-label={tr('Thema')} value={topic} onChange={(e) => { setTopic(e.target.value); setLimit(60); }}>
          <option value="all">{tr('Alle Themen (')}{base.length})</option>
          {topics.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <p className="muted vp-count">{list.length} {tr('Wörter')}{unit !== 'all' ? ` · Einheit ${unit}` : ''} · {list.filter((v) => p.cards[v.id]).length} {tr('gelernt')}</p>
      <div className="row">
        <button className="btn" disabled={!unseen.length} onClick={() => { const ids = unseen.slice(0, 10).map((v) => v.id); actions.learnCards(ids); setSession(ids); }}>{tr('10 neue aus dieser Auswahl')}</button>
        <button className="btn primary" disabled={list.length < 4} onClick={startQuiz}>{tr('Quiz (10 Fragen)')}</button>
        <button className="btn ghost" disabled={!list.length} onClick={() => actions.learnCards(list.map((v) => v.id))}>{tr('Alle in Wiederholung aufnehmen')}</button>
      </div>
      <div className="seg vp-view"><button type="button" className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}>☰ {tr('Liste')}</button><button type="button" className={view === 'cards' ? 'on' : ''} onClick={() => setView('cards')}>🃏 {tr('Karteikarten')}</button></div>
      {view === 'list' && <label className="check vp-ex"><input type="checkbox" checked={showEx} onChange={(e) => setShowEx(e.target.checked)} /> {tr('Beispielsätze anzeigen')}</label>}
      {view === 'cards' ? (
        <div className="fgrid">
          {list.slice(0, limit).map((v) => {
            const f = flipped.has(v.id);
            return (
              <button key={v.id} type="button" className={`fcard ${f ? 'flip' : ''}`} aria-pressed={f}
                onClick={() => setFlipped((o) => { const n = new Set(o); if (n.has(v.id)) n.delete(v.id); else n.add(v.id); return n; })}>
                <span className="fc-in">
                  <span className="fc-face fc-front"><small>{v.level}</small><b>{v.es}</b><i>{tr('Tippen zum Umdrehen')}</i></span>
                  <span className="fc-face fc-back"><b>{v.de}</b>{v.example && <em>{v.example}</em>}{v.exampleDe && <small>{v.exampleDe}</small>}</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : (
      <div className="list">
        {list.slice(0, limit).map((v) => (
          <div key={v.id} className="card row-item">
            <span className="badge">{v.level}</span>
            <div><b>{v.es}</b> <SpeakButton text={v.es} />
              <div className="muted">{p.settings.showDe && v.de}{v.region ? ` · ${v.region}` : ''}{v.register && v.register !== 'neutral' ? ` · ${v.register}` : ''}</div>
              {showEx && <ExampleLine v={v} />}
            </div>
            <span title={p.cards[v.id] ? tr('gelernt') : tr('neu')}>{p.cards[v.id] ? '✓' : '·'}</span>
          </div>
        ))}
      </div>
      )}
      {list.length > limit && <button className="btn" onClick={() => setLimit(limit + 100)}>{tr('Mehr anzeigen (')}{list.length - limit})</button>}
 </div>
  );
}

function Review({ ids, onDone }: { ids: string[]; onDone: () => void }) {
  const p = useProgress();
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [rev, setRev] = useState(false); // Richtung DE → ES
  const id = ids[i];
  if (!id) { return <div className="card center"><h2>{tr('Fertig! 🎉')}</h2><button className="btn primary" onClick={onDone}>{tr('Zurück')}</button></div>; }
  const v = vocabById(id)!;
  const card = p.cards[id] ?? newCard();
  const grade = (g: Grade) => {
    actions.gradeCard(id, g, twinsOf(id)); actions.addXp(g === 0 ? 1 : 2, 'vocab');
    setFlip(false); setI(i + 1);
  };
  return (
    <>
      <p className="muted">{i + 1}/{ids.length} <button className="chip" onClick={() => setRev(!rev)}>{rev ? 'DE → ES' : 'ES → DE'}</button> <button className="chip" onClick={onDone}>{tr('Abbrechen')}</button></p>
      <div className="card flash" onClick={() => setFlip(true)}>
        <p className="big">{rev ? v.de : v.es}</p>
        {!rev && <SpeakButton text={v.es} />}
        {flip && <><hr /><p className="big">{rev ? v.es : v.de}</p>{rev && <SpeakButton text={v.es} />}<ExampleLine v={v} /></>}
        {!flip && <p className="muted">{tr('Tippen zum Aufdecken')}</p>}
      </div>
      {flip && (
        <div className="row grades">
          {([['Nochmal', 0], ['Schwer', 1], ['Gut', 2], ['Leicht', 3]] as [string, Grade][]).map(([l, g]) => (
            <button key={g} className={`btn g${g}`} onClick={() => grade(g)}>{l}<small>{previewInterval(card, g)}</small></button>
          ))}
        </div>
      )}
    </>
  );
}
