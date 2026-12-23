import { OrderBoard } from './OrderBoard';
import type { ReactNode } from 'react';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { isTextField, keepFocus } from '../lib/keepFocus';
import { fx } from '../lib/fx';
import { isValidOrder } from '../lib/order';
import { useImmersive, type ImmTheme } from '../lib/immersive';
import { checkError, checkTransform, closest, core, fullInput, tokens, wordDiff } from '../lib/satz';
import { createPortal, flushSync } from 'react-dom';
import { checkText, expandAnswers, norm, shownAnswer, shuffle, similarity, styleIssues, wordHits } from '../lib/normalize';
import { accentSlips, tildeReason } from '../lib/accent';
import { listen, speak, sttSupported, ttsSupported } from '../lib/speech';
import { grammarById } from '../content/grammar';
import { GrammarDrop } from '../games/kit';
import { grammarOfExercise } from '../lib/grammarFor';
import { actions, useProgress, useStrictness, useT } from '../store';
import { taskText, tp, tr } from '../lib/i18n';
import type { AnswerResult, Exercise } from '../types';
import { LookupPanel } from './LookupPanel';
import { BuddyBubble, type Line } from './Buddy';
import { buddyLine, moodFor } from '../lib/buddy';
import { requestMic } from '../lib/consent';
import { sfx } from '../lib/sfx';
import { lolaPeek } from '../content/peek';

interface Props {
  exercises: Exercise[];
  onFinish: (r: { correct: number; total: number; wrongIds: string[] }) => void;
  onAnswer?: (ex: Exercise, res: AnswerResult) => void;
  /** Grammatikthemen dieser Übungen – im 📖-Panel direkt geöffnet */
  grammarIds?: string[];
  /** Keine Tipps/Grammatik (z. B. Einstufungstest) */
  noHelp?: boolean;
  /** Optional: Knopf links und Kurzinfo rechts in der Fortschrittszeile (z. B. „Beenden“ / Rundenstand) */
  topLead?: ReactNode;
  topInfo?: ReactNode;
  /** Herkunft für das Fehlertraining (z. B. „Grammatik“); ohne Angabe: „Übung“ */
  source?: string;
  /** Fehler nicht ins Fehlertraining übernehmen (Einstufungstest) */
  track?: boolean;
}

interface Tip { text: string; fifty?: boolean }
const first = (s: string, n: number) => s.slice(0, s.length > 4 ? n : 1);
/** Gestufte Tipps: Regel → konkreter Hinweis (→ 50:50) */
function tipsFor(ex: Exercise, gids: string[]): Tip[] {
  const g = gids.map(grammarById).find((x) => !!x);
  const t: Tip[] = [];
  if ('hint' in ex && ex.hint) t.push({ text: ex.hint });
  else if (g) t.push({ text: `${g.title}: ${g.summary}` });
  switch (ex.type) {
    case 'gap':
      if (!g && /\(/.test(ex.text)) t.push({ text: tr('Das Wort in Klammern musst du anpassen – achte auf Person, Zeit und Modus.') });
      t.push({ text: ex.answers.map((a, i) => `${ex.answers.length > 1 ? `${tr('Lücke')} ${i + 1}: ` : ''}${tr('beginnt mit „{s}…“ ({n} Zeichen)', { s: first(a[0], 2), n: a[0].length })}`).join(' · ') });
      break;
    case 'translate': { const w = ex.answers[0].split(' '); t.push({ text: tr('{n} Wörter – beginnt mit „{s} …“', { n: w.length, s: w.slice(0, w.length > 3 ? 2 : 1).join(' ') }) }); break; }
    case 'transform': { const w = shownAnswer(ex.answers).split(' '), k = (ex.start?.split(' ').length ?? 0) + 2; t.push({ text: tr('{n} Wörter – beginnt mit „{s} …“', { n: w.length, s: w.slice(0, k).join(' ') }) }); break; }
    case 'error': {
      // auch bei fehlerfreien Sätzen, damit der Tipp nichts verrät
      const w = tokens(ex.text), at = ex.bad < 0 ? ex.text.length % w.length : ex.bad, from = Math.max(0, Math.min(at - (ex.text.length % 3), w.length - 3));
      t.push({ text: tr('Sieh dir diese Stelle genau an: „{s}“', { s: w.slice(from, from + 3).join(' ') }) }); break;
    }
    case 'order': t.push({ text: tr('Der Satz beginnt mit „{s}“.', { s: ex.words[0] }) }); break;
    case 'choice': t.push({ text: tr('Zwei falsche Antworten sind ausgeblendet.'), fifty: true }); break;
    case 'listen': t.push({ text: tr('Spiel den Satz mit 🐢 langsam ab.') }); if (ex.mode === 'dictation') t.push({ text: tr('Der Satz beginnt mit „{s} …“', { s: (ex.answers?.[0] ?? ex.speak).split(' ').slice(0, 2).join(' ') }) }); break;
    case 'match': t.push({ text: tr('Beginne mit den Paaren, die du sicher kennst – der Rest ergibt sich.') }); break;
    case 'speak': t.push({ text: tr('Hör dir den Satz zuerst an (🔊) und sprich langsam und deutlich.') }); break;
  }
  return t;
}

type Slip = { wrote: string; correct: string; note?: string };
type Submit = (res: AnswerResult, shown: string, slips?: Slip[]) => void;
/** Schreibweise-Hinweise gegenüber der passenden Lösung (Akzente, Groß-/Kleinschreibung, Satzzeichen) – auch wenn sie bei diesem Niveau noch nicht zählen */
const slipsFor = (input: string, answers: string[], _st?: unknown): Slip[] => {
  const cands = expandAnswers(answers);
  for (const a of cands) { const s = accentSlips(input, a); if (s.length) return s; }
  const out: Slip[] = [];
  const iss = styleIssues(input, answers);
  const cand = cands.find((x) => norm(x, false) === norm(input, false));
  if (cand && iss.includes('case')) out.push({ wrote: input.trim(), correct: cand, note: tr('Groß-/Kleinschreibung') });
  if (cand && iss.includes('punct')) out.push({ wrote: input.trim(), correct: cand, note: tr('Satzzeichen (¿ ¡ ? !)') });
  return out;
};

export function ExercisePlayer({ exercises, onFinish, onAnswer, grammarIds = [], noHelp, topLead, topInfo, source = 'Übung', track = true }: Props) {
  const [i, setI] = useState(0);
  const [fb, setFb] = useState<{ res: AnswerResult; shown: string; line: Line; slips: Slip[]; calib?: 'over' | 'lucky' } | null>(null);
  const [conf, setConf] = useState<'guess' | 'mid' | 'sure' | null>(null);
  const { settings } = useProgress();
  const t = useT();
  useImmersive(({ Grammatik: 'grammar', Lektion: 'grammar', Lesen: 'read', Hören: 'listen', Sprechen: 'speak', Vokabeln: 'vocab', Verben: 'verbs' } as Record<string, ImmTheme>)[source] ?? 'general');
  const playful = settings.style === 'playful' && settings.buddy;
  const stats = useRef({ correct: 0, wrong: [] as string[] });
  const [combo, setCombo] = useState(0);
  const [tipN, setTipN] = useState(0);
  const [panel, setPanel] = useState(false);
  const base = useMemo(() => { const f = settings.skipSpeak ? exercises.filter((e) => e.type !== 'speak') : exercises; return f.length ? f : exercises; }, [exercises, settings.skipSpeak]);
  // Successive Relearning: falsch beantwortete Aufgaben kommen im selben Durchgang noch einmal (nach ~3 anderen) – zählt nicht in die Wertung
  const [list, setList] = useState<Exercise[]>(base);
  const baseSig = base.map((e) => e.id).join('|');
  useEffect(() => { setList(base); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [baseSig]);
  const retryObjs = useRef(new WeakSet<Exercise>());
  const skipped = useRef(0);
  const ex = list[i];
  // Grammatik zur konkreten Aufgabe (gemischte Runden, Aufwärm-Aufgaben aus anderen Themen) vor dem Thema der Sitzung
  const gids = useMemo(() => {
    const own = ex && !noHelp ? grammarOfExercise(ex) : [];
    return own.length ? [...new Set([...own, ...grammarIds])] : grammarIds;
  }, [ex, grammarIds, noHelp]);
  const tips = useMemo(() => (ex ? tipsFor(ex, gids) : []), [ex, gids]);
  const total = base.length;
  const isRetry = !!ex && retryObjs.current.has(ex);

  // Nächstes Eingabefeld sofort fokussieren, wenn vorher getippt wurde → Tastatur bleibt offen
  const refocus = useRef(false);
  const wrongRun = useRef(0);
  const nextRef = useRef<() => void>(() => undefined);
  useLayoutEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    document.querySelector<HTMLElement>('.player .card.ex input:not([aria-readonly=true]), .player .card.ex textarea:not([aria-readonly=true])')?.focus({ preventScroll: true });
  }, [i]);
  // Enter im (schreibgeschützten) Feld nach dem Prüfen = Weiter
  useLayoutEffect(() => {
    if (!fb) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Enter' && isTextField(document.activeElement)) { e.preventDefault(); nextRef.current(); } };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [fb]);

  if (!ex) return null;
  const submit: Submit = (res, shown, slips = []) => {
    if (fb) return;
    const cal = !isRetry && conf && ex.type !== 'speak' ? (conf === 'sure' && res === 'wrong' ? 'over' : conf === 'guess' && res === 'correct' ? 'lucky' : undefined) : undefined;
    if (!isRetry && conf && ex.type !== 'speak' && track) actions.recordCalib(conf, res === 'correct');
    if (isRetry) {
      // Wiederholungsversuch: nur Gedächtnismodell & Heilung, keine Wertung
      sfx(res); fx(res === 'wrong' ? 'bad' : 'ok');
      setFb({ res, shown, slips, line: buddyLine(res === 'correct' ? 'correct' : res) });
      if (track) { actions.recordAnswer(ex.id, res); if (res === 'correct') actions.healStep(ex.id); }
      return;
    }
    if (res !== 'wrong') stats.current.correct += res === 'correct' ? 1 : 0.5;
    else stats.current.wrong.push(ex.id);
    if (res === 'wrong' && track && ex.type !== 'speak') {
      const copy = { ...ex } as Exercise; retryObjs.current.add(copy);
      const at = Math.min(list.length, i + (cal === 'over' ? 2 : 4)); // überzeugter Fehler → früher wiederholen
      setList((l) => [...l.slice(0, at), copy, ...l.slice(at)]);
    }
    const c = res === 'correct' ? combo + 1 : 0;
    setCombo(c);
    wrongRun.current = res === 'wrong' ? wrongRun.current + 1 : 0;
    if (c === 5 || c === 10) lolaPeek('combo');
    if (wrongRun.current === 2) lolaPeek('struggle');
    sfx(res);
    if (res === 'wrong') fx('bad'); else fx(c >= 3 && c % 3 === 0 ? 'combo' : 'ok', c >= 3 ? { text: `🔥 ${c}` } : {});
    setFb({ res, shown, slips, calib: cal, line: buddyLine(res === 'correct' ? (c >= 3 && c % 3 === 0 ? 'combo' : 'correct') : res) });
    // Fragen zu einem Text (rq-) sind ohne den Text nicht lösbar → nicht ins Fehlertraining
    if (track) { if (res === 'wrong' && !ex.id.startsWith('rq-')) actions.logMistake(ex, ex.id.startsWith('vocab:') ? 'Vokabeln' : ex.id.startsWith('verb:') ? 'Verben' : source); else if (res === 'correct') actions.healStep(ex.id); }
    if (track) actions.recordAnswer(ex.id, cal === 'lucky' ? 'almost' : res); // geraten + richtig = noch nicht gefestigt
    onAnswer?.(ex, res);
  };
  const next = () => {
    refocus.current = isTextField(document.activeElement);
    if (i + 1 >= list.length) onFinish({ correct: stats.current.correct, total: Math.max(1, total - skipped.current), wrongIds: stats.current.wrong });
    else { setI(i + 1); setFb(null); setTipN(0); setConf(null); }
  };
  nextRef.current = next;
  /** Sprechaufgabe auslassen (z. B. unterwegs): zählt weder als richtig noch als Fehler */
  const skip = () => { skipped.current += 1; next(); };

  return (
    <div className="player">
      <div className="player-top">
        {topLead}
        <div className="progressbar" role="progressbar" aria-valuenow={i} aria-valuemax={total}>
          <span style={{ width: `${((i + (fb ? 1 : 0)) / list.length) * 100}%` }} />
        </div>
        {topInfo && <small className="player-info muted">{topInfo}</small>}
        <span className={`combo ${combo >= 3 ? 'hot' : ''}`} title={t('Richtig in Folge')}>{combo >= 3 ? '🔥' : '✓'} {combo}</span>
        {!noHelp && <>
          <button type="button" className="help-btn" disabled={!!fb || tipN >= tips.length} onClick={() => setTipN(tipN + 1)} title={t('Tipp anzeigen')}>💡<span className="lbl"> {t('Tipp')}</span>{tips.length - tipN > 0 && !fb && <small>{tips.length - tipN}</small>}</button>
          <button type="button" className="help-btn" onClick={() => setPanel(true)} title={t('Grammatik nachschlagen')}>📖<span className="lbl"> {t('Grammatik')}</span></button>
        </>}
      </div>
      {panel && createPortal(<><div className="panel-scrim" onClick={() => setPanel(false)} /><aside className="side-panel" role="dialog" aria-label={t('Grammatik')}><LookupPanel grammarIds={gids} onClose={() => setPanel(false)} /></aside></>, document.body)}
      <div className="card ex" key={`${ex.id}${isRetry ? '-r' : ''}`}>
        {isRetry && <p className="retry-tag">🔁 {t('Gleich nochmal – diesmal sitzt es!')}</p>}
        {tipN > 0 && <div className="tipbox">{tips.slice(0, tipN).map((x, k) => <p key={k}>💡 {x.text}</p>)}</div>}
        {settings.confidence && !fb && !isRetry && ex.type !== 'speak' && (
          <div className="conf" role="radiogroup" aria-label={t('Wie sicher bist du?')}>
            <small className="muted">{t('Wie sicher bist du?')}</small>
            {([['guess', '🎲', 'geraten'], ['mid', '🤔', 'ziemlich'], ['sure', '😎', 'sicher']] as const).map(([k, e, l]) => <button key={k} type="button" role="radio" aria-checked={conf === k} className={`chip ${conf === k ? 'on' : ''}`} onClick={() => setConf(conf === k ? null : k)}>{e} {t(l)}</button>)}
          </div>
        )}
        <ExerciseView ex={ex} locked={!!fb} onSubmit={submit} fifty={tips.slice(0, tipN).some((x) => x.fifty)} />
        {!fb && ex.type === 'speak' && <button type="button" className="btn ghost skip-speak" onClick={skip}>🔇 {t('Gerade nicht sprechen – überspringen')}</button>}
        {fb && (
          <div className={`feedback ${fb.res}`} role="status">
            {playful ? (
              <BuddyBubble line={fb.line} mood={fb.res === 'correct' && combo >= 3 ? 'cheer' : moodFor[fb.res]} size={78} auto={ex.type !== 'listen' && ex.type !== 'speak'} compact />
            ) : <strong>{fb.res === 'correct' ? (combo >= 3 ? t('✓ Richtig! {n} in Folge', { n: combo }) : t('✓ Richtig!')) : fb.res === 'almost' ? t('≈ Fast – achte auf Akzente') : t('✗ Leider falsch')}</strong>}
            {fb.calib === 'over' && <p className="conf-note">⚡ {t('Du warst dir sicher – genau solche Fehler merkst du dir jetzt am besten. Gleich nochmal!')}</p>}
            {fb.calib === 'lucky' && <p className="conf-note">🍀 {t('Richtig geraten – aber noch nicht gefestigt, das Thema kommt wieder.')}</p>}
            {fb.res !== 'correct' && <p>{t('Lösung')}: <b>{fb.shown}</b></p>}
            {fb.slips.length > 0 && (
              <div className="accent-fix">
                <b>✍️ {t('Schreibweise')}{fb.res === 'correct' ? ` ${t('(zählt je nach Niveau erst später als Fehler)')}` : ''}:</b>
                {fb.slips.map((s, k) => <p key={k}><s>{s.wrote}</s> → <b>{s.correct}</b> <small className="muted">{s.note ?? tildeReason(s.correct)}</small></p>)}
              </div>
            )}
            {ex.explanation && <p className="muted">{ex.explanation}</p>}
            {fb.res !== 'correct' && gids.length > 0 && <GrammarDrop ids={gids} />}
            <button className="btn primary" {...keepFocus(next)} autoFocus={!isTextField(document.activeElement)}>{i + 1 >= list.length ? t('Fertig') : t('Weiter')}</button>
          </div>
        )}
      </div>
    </div>
  );
}

function ExerciseView({ ex, locked, onSubmit, fifty }: { ex: Exercise; locked: boolean; onSubmit: Submit; fifty?: boolean }) {
  switch (ex.type) {
    case 'choice': return <Choice prompt={ex.prompt} options={ex.options} answer={ex.answer} locked={locked} onSubmit={onSubmit} fifty={fifty} />;
    case 'gap': return <Gap ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'translate': return <Translate ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'transform': return <Transform ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'error': return <ErrorFind ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'order': return <Order ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'match': return <Match ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'listen': return <Listen ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'speak': return <Speak ex={ex} locked={locked} onSubmit={onSubmit} />;
  }
}

function Choice({ prompt, options, answer, locked, onSubmit, fifty }: { prompt: string; options: string[]; answer: number; locked: boolean; onSubmit: Submit; fifty?: boolean }) {
  const [sel, setSel] = useState<number | null>(null);
  const t = useT();
  const hide = useMemo(() => shuffle(options.map((_, k) => k).filter((k) => k !== answer)).slice(0, Math.max(0, options.length - 2)), [options, answer]);
  return (
    <>
      <h3 className="prompt">{tp(prompt)}</h3>
      <div className="options">
        {options.map((o, k) => !(fifty && !locked && hide.includes(k)) && (
          <button key={k} type="button" disabled={locked}
            className={`opt ${sel === k ? 'sel' : ''} ${locked && k === answer ? 'right' : ''} ${locked && sel === k && k !== answer ? 'bad' : ''}`}
            onClick={() => setSel(k)}>{o}</button>
        ))}
      </div>
      {!locked && <button className="btn primary" disabled={sel === null} onClick={() => onSubmit(sel === answer ? 'correct' : 'wrong', options[answer])}>{t('Prüfen')}</button>}
    </>
  );
}

function Gap({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'gap' }>; locked: boolean; onSubmit: Submit }) {
  const strict = useStrictness();
  const t = useT();
  const parts = tp(ex.text).split('___');
  const [vals, setVals] = useState<string[]>(() => ex.answers.map(() => ''));
  const [marks, setMarks] = useState<AnswerResult[] | null>(null);
  const check = () => {
    const rs = ex.answers.map((a, k) => checkText(vals[k] ?? '', a, strict));
    setMarks(rs);
    const res: AnswerResult = rs.every((r) => r === 'correct') ? 'correct' : rs.every((r) => r !== 'wrong') ? 'almost' : 'wrong';
    onSubmit(res, ex.answers.map((a) => shownAnswer(a)).join(' / '), ex.answers.flatMap((a, k) => slipsFor(vals[k] ?? '', a)));
  };
  return (
    <>
      <h3 className="prompt">{ex.answers.length > 1 ? t('Ergänze die Lücken') : t('Ergänze die Lücke')}</h3>
      <p className="gap-text">
        {parts.map((p, k) => (
          <span key={k}>{p}{k < parts.length - 1 && (
            <><input className={`gap-input${marks ? ` m-${marks[k]}` : ''}`} value={vals[k] ?? ''} aria-readonly={locked} autoCapitalize="off" autoCorrect="off" spellCheck={false}
              aria-label={`${t('Lücke')} ${k + 1}`}
              onChange={(e) => { if (!locked) setVals(vals.map((v, j) => (j === k ? e.target.value : v))); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && !locked) { e.preventDefault(); e.stopPropagation(); check(); } }} />
            {marks && marks[k] === 'wrong' && ex.answers.length > 1 && <span className="gap-fix">{shownAnswer(ex.answers[k])}</span>}
            {k === parts.length - 2 && !locked && <button type="button" className="ok-btn sm" aria-label={t('Prüfen')} {...keepFocus(check)}>✓</button>}</>
          )}</span>
        ))}
      </p>
      {ex.hint && <p className="muted">{t('Tipp')}: {tp(ex.hint)}</p>}
      <AccentBar />
    </>
  );
}

function Translate({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'translate' }>; locked: boolean; onSubmit: Submit }) {
  const st = useStrictness();
  const strict = ex.direction === 'de-es' ? st : { accents: false };
  const t = useT();
  const [v, setV] = useState('');
  const check = () => onSubmit(checkText(v, ex.answers, strict), shownAnswer(ex.answers), ex.direction === 'de-es' ? slipsFor(v, ex.answers, st) : []);
  return (
    <>
      <h3 className="prompt">{ex.direction === 'de-es' ? t('Übersetze ins Spanische') : t('Übersetze ins Deutsche')}</h3>
      <p className="source">{ex.prompt}</p>
      {ex.direction === 'es-de' && <SrcSpeak text={ex.prompt} />}
      <div className="inrow">
        <textarea className="input" rows={2} value={v} aria-readonly={locked} spellCheck={false} onChange={(e) => { if (!locked) setV(e.target.value); }}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !locked) { e.preventDefault(); e.stopPropagation(); check(); } }} />
        {!locked && <button type="button" className="ok-btn" aria-label={t('Prüfen')} disabled={!v.trim()} {...keepFocus(check)}>✓</button>}
      </div>
      {ex.direction === 'de-es' && <AccentBar />}
    </>
  );
}

function Transform({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'transform' }>; locked: boolean; onSubmit: Submit }) {
  const strict = useStrictness();
  const t = useT();
  const [v, setV] = useState('');
  const [diff, setDiff] = useState<{ word: string; ok: boolean }[] | null>(null);
  const check = () => {
    const full = fullInput(ex, v), res = checkTransform(ex, v, strict), best = closest(ex.answers, full);
    if (res === 'wrong') setDiff(wordDiff(full, best));
    onSubmit(res, best, slipsFor(full, ex.answers));
  };
  return (
    <>
      <h3 className="prompt">🔧 {taskText(ex.prompt)}</h3>
      <p className="source" lang="es">{ex.source}</p>
      {ex.start && <p className="tf-start" lang="es">{ex.start} …</p>}
      <div className="inrow">
        <textarea className="input" rows={2} value={v} aria-label={t('Deine Antwort')} aria-readonly={locked} lang="es" autoCapitalize={ex.start ? 'off' : 'sentences'} autoCorrect="off" spellCheck={false} onChange={(e) => { if (!locked) setV(e.target.value); }}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !locked) { e.preventDefault(); e.stopPropagation(); if (v.trim()) check(); } }} />
        {!locked && <button type="button" className="ok-btn" aria-label={t('Prüfen')} disabled={!v.trim()} {...keepFocus(check)}>✓</button>}
      </div>
      {!locked && <AccentBar />}
      {diff && <p className="heard">{t('Deine Antwort')}: {diff.map((w, k) => <span key={k} className={w.ok ? 'hit' : 'miss'}>{w.word} </span>)}</p>}
    </>
  );
}

/** Falsches Wort antippen, verbessern – oder „Der Satz stimmt“ */
function ErrorFind({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'error' }>; locked: boolean; onSubmit: Submit }) {
  const strict = useStrictness();
  const t = useT();
  const words = useMemo(() => tokens(ex.text), [ex]);
  const [sel, setSel] = useState<number | null>(null);
  const [v, setV] = useState('');
  const inp = useRef<HTMLInputElement>(null);
  const pick = (k: number) => {
    if (locked || k === sel) return;
    // sofort rendern und fokussieren, damit die Handytastatur im selben Tippen aufgeht
    flushSync(() => { setSel(k); setV(core(words[k])[1]); });
    const el = inp.current;
    if (el) { el.focus({ preventScroll: true }); el.setSelectionRange(el.value.length, el.value.length); }
  };
  const acc = typeof strict === 'boolean' ? strict : strict.accents;
  const [near, setNear] = useState(false);
  const send = (s: number | null, fix: string) => {
    const res = checkError(ex, s, fix, acc);
    setNear(res === 'wrong' && s !== null && s === ex.bad);
    onSubmit(res, ex.bad < 0 ? `${ex.text} (${t('ohne Fehler')})` : ex.answers[0]);
  };
  const same = sel !== null && v.trim() === core(words[sel])[1];
  const ok = () => { if (sel !== null && v.trim() && !same) send(sel, v); };
  return (
    <>
      <h3 className="prompt">🔎 {t('Tippe das falsche Wort an und verbessere es')}</h3>
      <p className="ef-line" lang="es">
        {words.map((w, k) => {
          const [a, b, c] = core(w);
          if (locked && k === ex.bad) return <span key={k} className="ef-fixed">{a}<s>{b}</s>{ex.fix !== '-' && <b> {ex.fix}</b>}{c}</span>;
          return <button key={k} type="button" className={`ef-w ${sel === k ? 'sel' : ''}`} aria-pressed={sel === k} disabled={locked || !b} onClick={() => pick(k)}>{w}</button>;
        })}
      </p>
      {sel !== null && (
        <div className="inrow">
          <input ref={inp} className="input" value={v} aria-label={t('Verbesserung')} aria-readonly={locked} lang="es" autoCapitalize="off" autoCorrect="off" spellCheck={false}
            onChange={(e) => { if (!locked) setV(e.target.value); }}
            onKeyDown={(e) => { if (e.key === 'Enter' && !locked) { e.preventDefault(); e.stopPropagation(); ok(); } }} />
          {!locked && <button type="button" className="ok-btn" aria-label={t('Prüfen')} disabled={!v.trim() || same} {...keepFocus(ok)}>✓</button>}
        </div>
      )}
      {!locked && (
        <div className="row ef-acts">
          <button type="button" className="btn ghost" onClick={() => send(null, '')}>👍 {t('Der Satz stimmt')}</button>
          {sel !== null && <button type="button" className="btn ghost" onClick={() => send(sel, '')}>✂️ {t('Wort streichen')}</button>}
        </div>
      )}
      {!locked && sel !== null && <AccentBar />}
      {near && <p className="muted">{t('Die Stelle hast du richtig gefunden.')}</p>}
    </>
  );
}

function SrcSpeak({ text }: { text: string }) {
  const { settings } = useProgress();
  const t = useT();
  if (!ttsSupported()) return null;
  return <button className="icon-btn" aria-label={t('Vorlesen')} onClick={() => speak(text, settings)}>🔊</button>;
}

function AccentBar() {
  const t = useT();
  const insert = (ch: string) => {
    const el = document.activeElement as HTMLInputElement | HTMLTextAreaElement | null;
    if (!el || !('value' in el)) return;
    const s = el.selectionStart ?? el.value.length, e = el.selectionEnd ?? s;
    const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')?.set;
    setter?.call(el, el.value.slice(0, s) + ch + el.value.slice(e));
    el.dispatchEvent(new Event('input', { bubbles: true }));
    requestAnimationFrame(() => el.setSelectionRange(s + ch.length, s + ch.length));
  };
  return (
    <div className="accents" aria-label={t('Sonderzeichen')}>
      {['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'].map((c) => (
        <button key={c} type="button" className="chip" {...keepFocus(() => insert(c))}>{c}</button>
      ))}
    </div>
  );
}

function Order({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'order' }>; locked: boolean; onSubmit: Submit }) {
  const bank = useMemo(() => shuffle([...ex.words, ...(ex.distractors ?? [])].map((w, k) => ({ w, k }))), [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  const t = useT();
  const check = () => {
    const out = picked.map((k) => bank.find((b) => b.k === k)!.w);
    onSubmit(isValidOrder(out, ex.words, ex.alts) ? 'correct' : 'wrong', ex.words.join(' '));
  };
  return (
    <>
      <h3 className="prompt">{t('Bringe die Wörter in die richtige Reihenfolge')}</h3>
      <p className="source">{ex.prompt}</p>
      <OrderBoard toks={bank.map((x) => ({ k: x.k, t: x.w }))} picked={picked} setPicked={setPicked} disabled={locked} label={t('Deine Antwort')} />
      {!locked && <button className="btn primary" disabled={!picked.length} onClick={check}>{t('Prüfen')}</button>}
    </>
  );
}

function Match({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'match' }>; locked: boolean; onSubmit: Submit }) {
  const right = useMemo(() => shuffle(ex.pairs.map((p, k) => ({ t: p[1], k }))), [ex]);
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState<Record<number, number>>({});
  const [errors, setErrors] = useState(0);
  const t = useT();
  const pick = (rk: number) => {
    if (left === null || locked) return;
    if (left === rk) {
      const nd = { ...done, [left]: rk };
      setDone(nd); setLeft(null);
      if (Object.keys(nd).length === ex.pairs.length) onSubmit(errors === 0 ? 'correct' : errors < 3 ? 'almost' : 'wrong', ex.pairs.map((p) => `${p[0]} = ${p[1]}`).join('; '));
    } else { setErrors(errors + 1); setLeft(null); }
  };
  return (
    <>
      <h3 className="prompt">{tp(ex.prompt)}</h3>
      <div className="match">
        <div>{ex.pairs.map((p, k) => <button key={k} disabled={k in done || locked} className={`opt ${left === k ? 'sel' : ''} ${k in done ? 'right' : ''}`} onClick={() => setLeft(k)}>{p[0]}</button>)}</div>
        <div>{right.map((r) => <button key={r.k} disabled={r.k in done || locked} className={`opt ${r.k in done ? 'right' : ''}`} onClick={() => pick(r.k)}>{r.t}</button>)}</div>
      </div>
      <p className="muted">{t('Fehler')}: {errors}</p>
    </>
  );
}

function Listen({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'listen' }>; locked: boolean; onSubmit: Submit }) {
  const { settings } = useProgress();
  const strict = useStrictness();
  const t = useT();
  const [v, setV] = useState('');
  const [sel, setSel] = useState<number | null>(null);
  const play = (slow = false) => {
    if (ex.audio) { const a = new Audio(ex.audio); a.playbackRate = slow ? 0.7 : 1; void a.play(); }
    else speak(ex.speak, { ...settings, ttsRate: slow ? 0.6 : settings.ttsRate });
  };
  const canPlay = !!ex.audio || ttsSupported();
  return (
    <>
      <h3 className="prompt">{ex.mode === 'dictation' ? t('Höre zu und schreibe, was du hörst') : tp(ex.question ?? '')}</h3>
      {canPlay ? (
        <div className="row"><button className="btn" onClick={() => play()}>▶ {t('Abspielen')}</button><button className="btn ghost" onClick={() => play(true)}>🐢 {t('Langsam')}</button></div>
      ) : <p className="muted">{t('Audio wird von diesem Browser nicht unterstützt.')} Text: <i>{ex.speak}</i></p>}
      {ex.mode === 'dictation' ? (
        <>
          <div className="inrow">
            <textarea className="input" rows={2} value={v} aria-readonly={locked} spellCheck={false} onChange={(e) => { if (!locked) setV(e.target.value); }} />
            {!locked && <button type="button" className="ok-btn" aria-label={t('Prüfen')} disabled={!v.trim()} {...keepFocus(() => onSubmit(checkText(v, ex.answers ?? [ex.speak], strict), shownAnswer(ex.answers ?? [ex.speak]), slipsFor(v, ex.answers ?? [ex.speak], strict)))}>✓</button>}
          </div>
          <AccentBar />
        </>
      ) : (
        <>
          <div className="options">{ex.options!.map((o, k) => (
            <button key={k} disabled={locked} className={`opt ${sel === k ? 'sel' : ''} ${locked && k === ex.answer ? 'right' : ''}`} onClick={() => setSel(k)}>{o}</button>
          ))}</div>
          {!locked && <button className="btn primary" disabled={sel === null} onClick={() => onSubmit(sel === ex.answer ? 'correct' : 'wrong', ex.options![ex.answer!])}>{t('Prüfen')}</button>}
        </>
      )}
    </>
  );
}

function Speak({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'speak' }>; locked: boolean; onSubmit: Submit }) {
  const { settings } = useProgress();
  const [rec, setRec] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [err, setErr] = useState('');
  const t = useT();
  const stop = useRef<() => void>(() => {});
  const start = async () => {
    if (!(await requestMic())) return;
    setErr(''); setRec(true);
    stop.current = listen(settings.dialect, {
      onResult: (txt) => {
        setHeard(txt);
        const s = similarity(txt, ex.target);
        onSubmit(s >= 0.85 ? 'correct' : s >= 0.6 ? 'almost' : 'wrong', ex.target);
      },
      onError: setErr, onEnd: () => setRec(false),
    });
  };
  return (
    <>
      <h3 className="prompt">{tp(ex.prompt)}</h3>
      <p className="source big">{ex.target} <SrcSpeak text={ex.target} /></p>
      {sttSupported() ? (
        !locked && <button className={`btn primary ${rec ? 'rec' : ''}`} onClick={rec ? () => stop.current() : start}>{rec ? `⏹ ${t('Stopp')}` : `🎤 ${t('Sprechen')}`}</button>
      ) : (
        <>
          <p className="muted">{t('Spracherkennung nicht verfügbar – bewerte dich selbst.')}</p>
          {!locked && <div className="row"><button className="btn" onClick={() => onSubmit('correct', ex.target)}>{t('Gut gesprochen')}</button><button className="btn ghost" onClick={() => onSubmit('wrong', ex.target)}>{t('Nochmal üben')}</button></div>}
        </>
      )}
      {err && <p className="bad-text">{err}</p>}
      {heard !== null && (
        <p className="heard">{t('Erkannt')}: <i>{heard}</i><br />
          {wordHits(ex.target, heard).map((w, k) => <span key={k} className={w.ok ? 'hit' : 'miss'}>{w.word} </span>)}
        </p>
      )}
    </>
  );
}
