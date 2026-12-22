import { fx } from '../lib/fx';
import { useImmersive } from '../lib/immersive';
import { keepFocus } from '../lib/keepFocus';
import { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Conjugator } from '../components/Conjugator';
import { SpeakButton } from '../components/SpeakButton';
import { IMP_PERSONS, MOODS, TENSES, tenseById, type TenseDef } from '../content/tenses';
import { GROUP_LABEL, PERSONS, VERBS, type Verb, type VerbGroup } from '../content/verbs';
import { accentSlips, tildeReason } from '../lib/accent';
import { checkText, shuffle } from '../lib/normalize';
import { sfx } from '../lib/sfx';
import { actions, levelOf, strictnessFor, useProgress } from '../store';
import { LEVELS } from '../types';
import { tr } from '../lib/i18n';
import { verbExercise } from '../lib/generate';

type Mode = 'blitz' | 'table' | 'lookup';
type Q = { v: Verb; t: TenseDef; person: number };

const PAST = ['indef', 'impf', 'perf', 'plus', 'ant', 'simpf', 'sperf', 'splus'];
const personLabel = (t: TenseDef, i: number) => (t.single ? '' : t.mood === 'Imperativo' ? IMP_PERSONS[i] : PERSONS[i]);
const personsOf = (t: TenseDef, v: Verb) => t.forms(v).map((f, i) => (f.length ? i : -1)).filter((i) => i >= 0);
const LS = 'loentiendo:verbtenses';

export default function VerbTrainer() {
  const p = useProgress();
  const lvl = levelOf(p);
  const upTo = (l: string) => TENSES.filter((t) => LEVELS.indexOf(t.level) <= LEVELS.indexOf(l as typeof lvl)).map((t) => t.id);
  const [mode, setMode] = useState<Mode>('blitz');
  const [params] = useSearchParams();
  const fromMap = params.get('t');
  const [sel, setSel] = useState<string[]>(() => { if (fromMap && tenseById(fromMap)) return [fromMap]; try { const x = JSON.parse(localStorage.getItem(LS) ?? 'null'); if (Array.isArray(x) && x.length) return x; } catch { /* */ } return ['pres']; });
  const save = (x: string[]) => { setSel(x); try { localStorage.setItem(LS, JSON.stringify(x)); } catch { /* */ } };
  const toggle = (id: string) => save(sel.includes(id) ? (sel.length > 1 ? sel.filter((x) => x !== id) : sel) : [...sel, id]);
  const [groups, setGroups] = useState<VerbGroup[]>(params.get('irr') ? ['stem', 'irregular'] : ['regular', 'stem', 'irregular', 'reflexive']);
  const irrOnly = groups.length === 2 && groups.includes('stem') && groups.includes('irregular');
  const pool = useMemo(() => VERBS.filter((v) => groups.includes(v.group)), [groups]);
  const toggleG = (g: VerbGroup) => setGroups((x) => (x.includes(g) ? x.filter((y) => y !== g) : [...x, g]));
  const tenses = TENSES.filter((t) => sel.includes(t.id));

  const stat = (t: TenseDef) => pool.reduce((a, v) => { const s = p.verbs[`${v.inf}|${t.id}`]; return s ? { ok: a.ok + s.ok, n: a.n + s.ok + s.fail } : a; }, { ok: 0, n: 0 });
  const weak = pool.flatMap((v) => tenses.map((t) => ({ v, t, s: p.verbs[`${v.inf}|${t.id}`] }))).filter((x) => x.s?.fail).sort((a, b) => a.s!.ok / (a.s!.ok + a.s!.fail) - b.s!.ok / (b.s!.ok + b.s!.fail)).slice(0, 6);

  return (
    <>
      <div className="page-head"><h1>{tr('Verbentrainer')}</h1><Link className="chip" to="/verben-karte" aria-label={tr('Mindmap')} title={tr('Mindmap')}>🌳 <span className="ph-lbl">{tr('Mindmap')}</span></Link></div>
      <details className="vt-setup">
        <summary>⚙ <b>{tr('Einstellungen')}</b> <span className="muted">· {irrOnly ? '🔥 ' : ''}{mode === 'blitz' ? '⚡' : mode === 'table' ? '📋' : '🔎'} · {tenses.length} {tr('Zeiten')}</span></summary>
      <button type="button" className={`irr-toggle ${irrOnly ? 'on' : ''}`} onClick={() => setGroups(irrOnly ? ['regular', 'stem', 'irregular', 'reflexive'] : ['stem', 'irregular'])}>
        🔥 <span><b>{tr('Fokus: unregelmäßige Verben')}</b><small>{irrOnly ? tr('An – nur Stammwechsler und unregelmäßige Verben') : tr('Aus – alle Verbgruppen')}</small></span><i>{irrOnly ? 'ON' : 'OFF'}</i>
      </button>
      <div className="tabs" role="tablist">
        {([['blitz', tr('⚡ Blitz')], ['table', tr('📋 Tabelle')], ['lookup', tr('🔎 Konjugator')]] as [Mode, string][]).map(([m, l]) => <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{l}</button>)}
      </div>
      {mode !== 'lookup' && (
        <details className="card tense-pick">
          <summary><b>{tr('Zeiten & Modi')}</b> <span className="muted">· {tenses.map((t) => t.short).join(', ')}</span> <span className="chip">{tr('ändern ▾')}</span></summary>
          <div className="row chips">
            <button className="chip" onClick={() => save(upTo(lvl))}>{tr('🎯 Mein Niveau (')}{lvl})</button>
            <button className="chip" onClick={() => save(PAST)}>{tr('⏪ Alle Vergangenheiten')}</button>
            <button className="chip" onClick={() => save(TENSES.filter((t) => t.mood === 'Subjuntivo').map((t) => t.id))}>{tr('Subjuntivo komplett')}</button>
            <button className="chip" onClick={() => save(TENSES.map((t) => t.id))}>{tr('Alles')}</button>
          </div>
          {MOODS.map((m) => (
            <div key={m} className="mood-row">
              <p className="mood-name">{m}</p>
              <div className="tabs">
                {TENSES.filter((t) => t.mood === m).map((t) => { const s = stat(t); return (
                  <button key={t.id} className={sel.includes(t.id) ? 'on' : ''} onClick={() => toggle(t.id)} title={t.label}>
                    {t.label.replace(/ \(.*\)$/, '')} <small className="lvl">{t.level}</small>{s.n > 0 && <small className="pct"> {Math.round((s.ok / s.n) * 100)}%</small>}
                  </button>
                ); })}
              </div>
            </div>
          ))}
          <p className="mood-name">{tr('Verbgruppen')}</p>
          <div className="tabs">{(Object.keys(GROUP_LABEL) as VerbGroup[]).map((g) => <button key={g} className={groups.includes(g) ? 'on' : ''} onClick={() => toggleG(g)}>{GROUP_LABEL[g]}</button>)}</div>
        </details>
      )}
      </details>
      {mode !== 'lookup' && weak.length > 0 && <p className="muted small">{tr('Schwächen:')} {weak.map((w) => `${w.v.inf} (${w.t.short})`).join(' · ')}</p>}
      {mode === 'lookup' ? <Conjugator />
        : pool.length === 0 ? <p>{tr('Wähle mindestens eine Verbgruppe.')}</p>
        : mode === 'blitz' ? <Blitz key={sel.join() + groups.join()} pool={pool} tenses={tenses} weak={weak.map((w) => ({ v: w.v, t: w.t }))} />
        : <Table key={sel.join() + groups.join()} pool={pool} tenses={tenses} />}
    </>
  );
}

function Blitz({ pool, tenses, weak }: { pool: Verb[]; tenses: TenseDef[]; weak: { v: Verb; t: TenseDef }[] }) {
  const p = useProgress();
  const make = (): Q[] => {
    const pick = (v: Verb, t: TenseDef): Q => { const ps = personsOf(t, v); return { v, t, person: ps[Math.floor(Math.random() * ps.length)] }; };
    const wk = weak.slice(0, 3).map((w) => pick(w.v, w.t));
    const rest = shuffle([...pool]).slice(0, 12 - wk.length).map((v) => pick(v, tenses[Math.floor(Math.random() * tenses.length)]));
    return shuffle([...wk, ...rest]);
  };
  useImmersive('verbs');
  const [qs, setQs] = useState<Q[]>(make);
  const [i, setI] = useState(0);
  const [val, setVal] = useState('');
  const [res, setRes] = useState<null | 'ok' | 'almost' | 'bad'>(null);
  const [score, setScore] = useState(0);
  const inp = useRef<HTMLInputElement>(null);
  const q = qs[i];
  if (!q) {
    const xp = score * 2;
    return <div className="card center"><h2>{score}/{qs.length} {tr('richtig 🎉')}</h2><p>+{xp} XP</p>
      <button className="btn primary" onClick={() => { actions.addXp(xp, 'grammar'); setQs(make()); setI(0); setScore(0); }}>{tr('Nächste Runde')}</button></div>;
  }
  const answers = q.t.forms(q.v)[q.person];
  const check = () => {
    const r = checkText(val, answers, strictnessFor(p));
    setRes(r === 'correct' ? 'ok' : r === 'almost' ? 'almost' : 'bad');
    sfx(r === 'correct' ? 'correct' : r === 'almost' ? 'almost' : 'wrong');
    fx(r === 'wrong' ? 'bad' : 'ok');
    if (r === 'correct') setScore(score + 1);
    actions.gradeVerb(`${q.v.inf}|${q.t.id}`, r === 'correct');
    if (r === 'wrong') actions.logMistake(verbExercise(q.v, q.t, q.person), 'Verben');
    else if (r === 'correct') actions.healStep(`verb:${q.v.inf}|${q.t.id}|${q.person}`);
  };
  const next = () => { setI(i + 1); setVal(''); setRes(null); setTimeout(() => inp.current?.focus(), 50); };
  const slips = res ? answers.map((a) => accentSlips(val, a)).find((s) => s.length) ?? [] : [];
  const refl = q.v.group === 'reflexive';
  return (
    <div className="card center verb-q">
      <p className="muted">{i + 1}/{qs.length}</p>
      <p className="tense-tag"><span className="badge alt">{q.t.mood}</span> <b>{q.t.label}</b></p>
      <p className="big"><b>{q.v.inf}</b> <span className="muted">({q.v.de})</span></p>
      {!q.t.single && <p className="big">→ {personLabel(q.t, q.person)}</p>}
      {refl && !q.t.single && <p className="muted small">{tr('inkl. Pronomen')}{q.t.mood === 'Imperativo' ? ' (angehängt bzw. davor bei Verneinung)' : ''}</p>}
      {q.t.id === 'impn' && <p className="muted small">{tr('mit „no“')}</p>}
      <div className="inrow">
        <input ref={inp} autoFocus className="input" value={val} aria-readonly={!!res} placeholder={tr('Form eintippen…')} autoCapitalize="off" autoCorrect="off" spellCheck={false}
          onChange={(e) => { if (!res) setVal(e.target.value); }} onKeyDown={(e) => { if (e.key === 'Enter') (res ? next() : val.trim() && check()); }} />
        {!res ? <button type="button" className="ok-btn" aria-label={tr('Prüfen')} disabled={!val.trim()} {...keepFocus(check)}>✓</button>
          : <button type="button" className="ok-btn" aria-label={tr('Weiter')} {...keepFocus(next)}>→</button>}
      </div>
      {res && (
        <div className={`verb-fb ${res}`}>
          <p>{res === 'ok' ? tr('✓ Richtig!') : res === 'almost' ? tr('≈ Fast – nur die Akzente: ') : tr('✗ Richtig: ')}{res !== 'ok' && <b>{answers.join(' / ')}</b>} <SpeakButton text={answers[0]} /></p>
          {res === 'ok' && answers.length > 1 && <p className="muted small">{tr('Auch möglich:')} {answers.filter((a) => a !== val.trim().toLowerCase()).join(' / ')}</p>}
          {slips.map((s, k) => <p key={k} className="accent-fix"><s>{s.wrote}</s> → <b>{s.correct}</b> <small>{tildeReason(s.correct)}</small></p>)}
        </div>
      )}
      <div className="accents row center">{['á', 'é', 'í', 'ó', 'ú', 'ñ'].map((c) => <button key={c} type="button" className="chip" disabled={!!res} {...keepFocus(() => { setVal(val + c); inp.current?.focus(); })}>{c}</button>)}</div>
    </div>
  );
}

function Table({ pool, tenses }: { pool: Verb[]; tenses: TenseDef[] }) {
  const p = useProgress();
  const rnd = () => ({ v: pool[Math.floor(Math.random() * pool.length)], t: tenses[Math.floor(Math.random() * tenses.length)] });
  const [cur, setCur] = useState(rnd);
  const [vals, setVals] = useState<string[]>(Array(6).fill(''));
  const [shown, setShown] = useState(false);
  const { v, t } = cur;
  const forms = t.forms(v);
  const persons = personsOf(t, v);
  const results = forms.map((a, i) => (a.length ? checkText(vals[i], a, strictnessFor(p)) : 'correct'));
  const nextVerb = () => { setCur(rnd()); setVals(Array(6).fill('')); setShown(false); };
  const submit = () => {
    setShown(true);
    const ok = results.every((r) => r === 'correct');
    sfx(ok ? 'correct' : 'wrong');
    actions.gradeVerb(`${v.inf}|${t.id}`, ok);
    if (ok) actions.addXp(6, 'grammar');
    results.forEach((r, k) => { if (forms[k].length) { if (r === 'wrong') actions.logMistake(verbExercise(v, t, k), 'Verben'); else if (r === 'correct') actions.healStep(`verb:${v.inf}|${t.id}|${k}`); } });
  };
  return (
    <div className="card">
      <p className="tense-tag center"><span className="badge alt">{t.mood}</span> <b>{t.label}</b>{tenses.length > 1 && <button className="chip" onClick={() => setCur({ v, t: tenseById(tenses[(tenses.indexOf(t) + 1) % tenses.length].id)! })}>{tr('andere Zeit ↻')}</button>}</p>
      <p className="big center"><b>{v.inf}</b> <span className="muted">({v.de})</span> <SpeakButton text={v.inf} /></p>
      <p className="muted center">{GROUP_LABEL[v.group]}</p>
      {persons.map((i) => (
        <div key={i} className="conj-row">
          <span className="conj-p">{personLabel(t, i) || t.label}</span>
          <input className="input" style={{ borderColor: shown ? (results[i] === 'correct' ? 'var(--ok)' : results[i] === 'almost' ? 'var(--gold)' : 'var(--bad)') : undefined }} value={vals[i]} disabled={shown}
            autoCapitalize="off" autoCorrect="off" spellCheck={false} onChange={(e) => setVals(vals.map((x, j) => (j === i ? e.target.value : x)))} />
          {shown && results[i] !== 'correct' && <b className="conj-sol">{forms[i].join(' / ')}</b>}
        </div>
      ))}
      <div className="row">{!shown ? <button className="btn primary" onClick={submit}>{tr('Prüfen')}</button> : <button className="btn primary" onClick={nextVerb}>{tr('Nächstes Verb')}</button>}</div>
    </div>
  );
}
