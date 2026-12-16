import { useMemo, useRef, useState } from 'react';
import { checkText, shuffle, similarity, wordHits } from '../lib/normalize';
import { accentSlips, tildeReason } from '../lib/accent';
import { listen, speak, sttSupported, ttsSupported } from '../lib/speech';
import { grammarById } from '../content/grammar';
import { useProgress, useStrictAccents } from '../store';
import type { AnswerResult, Exercise } from '../types';
import { LookupPanel } from './LookupPanel';
import { BuddyBubble, type Line } from './Buddy';
import { buddyLine, moodFor } from '../lib/buddy';
import { requestMic } from '../lib/consent';
import { sfx } from '../lib/sfx';

interface Props {
  exercises: Exercise[];
  onFinish: (r: { correct: number; total: number; wrongIds: string[] }) => void;
  onAnswer?: (ex: Exercise, res: AnswerResult) => void;
  /** Grammatikthemen dieser Übungen – im 📖-Panel direkt geöffnet */
  grammarIds?: string[];
  /** Keine Tipps/Grammatik (z. B. Einstufungstest) */
  noHelp?: boolean;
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
      if (!g && /\(/.test(ex.text)) t.push({ text: 'Das Wort in Klammern musst du anpassen – achte auf Person, Zeit und Modus.' });
      t.push({ text: ex.answers.map((a, i) => `${ex.answers.length > 1 ? `Lücke ${i + 1}: ` : ''}beginnt mit „${first(a[0], 2)}…“ (${a[0].length} Zeichen)`).join(' · ') });
      break;
    case 'translate': { const w = ex.answers[0].split(' '); t.push({ text: `${w.length} Wörter – beginnt mit „${w.slice(0, w.length > 3 ? 2 : 1).join(' ')} …“` }); break; }
    case 'order': t.push({ text: `Der Satz beginnt mit „${ex.words[0]}“.` }); break;
    case 'choice': t.push({ text: 'Zwei falsche Antworten sind ausgeblendet.', fifty: true }); break;
    case 'listen': t.push({ text: 'Spiel den Satz mit 🐢 langsam ab.' }); if (ex.mode === 'dictation') t.push({ text: `Der Satz beginnt mit „${(ex.answers?.[0] ?? ex.speak).split(' ').slice(0, 2).join(' ')} …“` }); break;
    case 'match': t.push({ text: 'Beginne mit den Paaren, die du sicher kennst – der Rest ergibt sich.' }); break;
    case 'speak': t.push({ text: 'Hör dir den Satz zuerst an (🔊) und sprich langsam und deutlich.' }); break;
  }
  return t;
}

type Slip = { wrote: string; correct: string };
type Submit = (res: AnswerResult, shown: string, slips?: Slip[]) => void;
/** Akzentfehler gegenüber der passenden Lösung (auch wenn sie bei A1/A2 noch als richtig zählen) */
const slipsFor = (input: string, answers: string[]): Slip[] => { for (const a of answers) { const s = accentSlips(input, a); if (s.length) return s; } return []; };

export function ExercisePlayer({ exercises, onFinish, onAnswer, grammarIds = [], noHelp }: Props) {
  const [i, setI] = useState(0);
  const [fb, setFb] = useState<{ res: AnswerResult; shown: string; line: Line; slips: Slip[] } | null>(null);
  const { settings } = useProgress();
  const playful = settings.style === 'playful' && settings.buddy;
  const stats = useRef({ correct: 0, wrong: [] as string[] });
  const [combo, setCombo] = useState(0);
  const [tipN, setTipN] = useState(0);
  const [panel, setPanel] = useState(false);
  const ex = exercises[i];
  const tips = useMemo(() => (ex ? tipsFor(ex, grammarIds) : []), [ex, grammarIds]);
  const total = exercises.length;

  if (!ex) return null;
  const submit: Submit = (res, shown, slips = []) => {
    if (fb) return;
    if (res !== 'wrong') stats.current.correct += res === 'correct' ? 1 : 0.5;
    else stats.current.wrong.push(ex.id);
    const c = res === 'correct' ? combo + 1 : 0;
    setCombo(c);
    sfx(res);
    setFb({ res, shown, slips, line: buddyLine(res === 'correct' ? (c >= 3 && c % 3 === 0 ? 'combo' : 'correct') : res) });
    onAnswer?.(ex, res);
  };
  const next = () => {
    if (i + 1 >= total) onFinish({ correct: stats.current.correct, total, wrongIds: stats.current.wrong });
    else { setI(i + 1); setFb(null); setTipN(0); }
  };

  return (
    <div className="player">
      <div className="player-top">
        <div className="progressbar" role="progressbar" aria-valuenow={i} aria-valuemax={total}>
          <span style={{ width: `${((i + (fb ? 1 : 0)) / total) * 100}%` }} />
        </div>
        <span className={`combo ${combo >= 3 ? 'hot' : ''}`} title="Richtig in Folge">{combo >= 3 ? '🔥' : '✓'} {combo}</span>
        {!noHelp && <>
          <button type="button" className="help-btn" disabled={!!fb || tipN >= tips.length} onClick={() => setTipN(tipN + 1)} title="Tipp anzeigen">💡<span className="lbl"> Tipp</span>{tips.length - tipN > 0 && !fb && <small>{tips.length - tipN}</small>}</button>
          <button type="button" className="help-btn" onClick={() => setPanel(true)} title="Grammatik nachschlagen">📖<span className="lbl"> Grammatik</span></button>
        </>}
      </div>
      {panel && <><div className="panel-scrim" onClick={() => setPanel(false)} /><aside className="side-panel" role="dialog" aria-label="Grammatik"><LookupPanel grammarIds={grammarIds} onClose={() => setPanel(false)} /></aside></>}
      <div className="card ex" key={ex.id}>
        {tipN > 0 && <div className="tipbox">{tips.slice(0, tipN).map((t, k) => <p key={k}>💡 {t.text}</p>)}</div>}
        <ExerciseView ex={ex} locked={!!fb} onSubmit={submit} fifty={tips.slice(0, tipN).some((t) => t.fifty)} />
        {fb && (
          <div className={`feedback ${fb.res}`} role="status">
            {playful ? (
              <BuddyBubble line={fb.line} mood={fb.res === 'correct' && combo >= 3 ? 'cheer' : moodFor[fb.res]} size={78} auto={ex.type !== 'listen' && ex.type !== 'speak'} compact />
            ) : <strong>{fb.res === 'correct' ? (combo >= 3 ? `✓ Richtig! ${combo} in Folge` : '✓ Richtig!') : fb.res === 'almost' ? '≈ Fast – achte auf Akzente' : '✗ Leider falsch'}</strong>}
            {fb.res !== 'correct' && <p>Lösung: <b>{fb.shown}</b></p>}
            {fb.slips.length > 0 && (
              <div className="accent-fix">
                <b>✍️ Akzente{fb.res === 'correct' ? ' (ab B1 zählt das als Fehler)' : ''}:</b>
                {fb.slips.map((s, k) => <p key={k}><s>{s.wrote}</s> → <b>{s.correct}</b> <small className="muted">{tildeReason(s.correct)}</small></p>)}
              </div>
            )}
            {ex.explanation && <p className="muted">{ex.explanation}</p>}
            <button className="btn primary" onClick={next} autoFocus>{i + 1 >= total ? 'Fertig' : 'Weiter'}</button>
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
    case 'order': return <Order ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'match': return <Match ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'listen': return <Listen ex={ex} locked={locked} onSubmit={onSubmit} />;
    case 'speak': return <Speak ex={ex} locked={locked} onSubmit={onSubmit} />;
  }
}

function Choice({ prompt, options, answer, locked, onSubmit, fifty }: { prompt: string; options: string[]; answer: number; locked: boolean; onSubmit: Submit; fifty?: boolean }) {
  const [sel, setSel] = useState<number | null>(null);
  const hide = useMemo(() => shuffle(options.map((_, k) => k).filter((k) => k !== answer)).slice(0, Math.max(0, options.length - 2)), [options, answer]);
  return (
    <>
      <h3 className="prompt">{prompt}</h3>
      <div className="options">
        {options.map((o, k) => !(fifty && !locked && hide.includes(k)) && (
          <button key={k} type="button" disabled={locked}
            className={`opt ${sel === k ? 'sel' : ''} ${locked && k === answer ? 'right' : ''} ${locked && sel === k && k !== answer ? 'bad' : ''}`}
            onClick={() => setSel(k)}>{o}</button>
        ))}
      </div>
      {!locked && <button className="btn primary" disabled={sel === null} onClick={() => onSubmit(sel === answer ? 'correct' : 'wrong', options[answer])}>Prüfen</button>}
    </>
  );
}

function Gap({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'gap' }>; locked: boolean; onSubmit: Submit }) {
  const strict = useStrictAccents();
  const parts = ex.text.split('___');
  const [vals, setVals] = useState<string[]>(() => ex.answers.map(() => ''));
  const check = () => {
    const rs = ex.answers.map((a, k) => checkText(vals[k] ?? '', a, strict));
    const res: AnswerResult = rs.every((r) => r === 'correct') ? 'correct' : rs.every((r) => r !== 'wrong') ? 'almost' : 'wrong';
    onSubmit(res, ex.answers.map((a) => a[0]).join(' / '), ex.answers.flatMap((a, k) => slipsFor(vals[k] ?? '', a)));
  };
  return (
    <>
      <h3 className="prompt">Ergänze die Lücke{ex.answers.length > 1 ? 'n' : ''}</h3>
      <p className="gap-text">
        {parts.map((p, k) => (
          <span key={k}>{p}{k < parts.length - 1 && (
            <input className="gap-input" value={vals[k] ?? ''} disabled={locked} autoCapitalize="off" autoCorrect="off" spellCheck={false}
              aria-label={`Lücke ${k + 1}`}
              onChange={(e) => setVals(vals.map((v, j) => (j === k ? e.target.value : v)))}
              onKeyDown={(e) => e.key === 'Enter' && !locked && check()} />
          )}</span>
        ))}
      </p>
      {ex.hint && <p className="muted">Tipp: {ex.hint}</p>}
      <AccentBar />
      {!locked && <button className="btn primary" onClick={check}>Prüfen</button>}
    </>
  );
}

function Translate({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'translate' }>; locked: boolean; onSubmit: Submit }) {
  const strict = useStrictAccents();
  const [v, setV] = useState('');
  const check = () => onSubmit(checkText(v, ex.answers, strict), ex.answers[0], slipsFor(v, ex.answers));
  return (
    <>
      <h3 className="prompt">Übersetze ins {ex.direction === 'de-es' ? 'Spanische' : 'Deutsche'}</h3>
      <p className="source">{ex.prompt}</p>
      {ex.direction === 'es-de' && <SrcSpeak text={ex.prompt} />}
      <textarea className="input" rows={2} value={v} disabled={locked} spellCheck={false} onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !locked) { e.preventDefault(); check(); } }} />
      {ex.direction === 'de-es' && <AccentBar />}
      {!locked && <button className="btn primary" disabled={!v.trim()} onClick={check}>Prüfen</button>}
    </>
  );
}

function SrcSpeak({ text }: { text: string }) {
  const { settings } = useProgress();
  if (!ttsSupported()) return null;
  return <button className="icon-btn" aria-label="Vorlesen" onClick={() => speak(text, settings)}>🔊</button>;
}

function AccentBar() {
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
    <div className="accents" aria-label="Sonderzeichen">
      {['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'].map((c) => (
        <button key={c} type="button" className="chip" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(c)}>{c}</button>
      ))}
    </div>
  );
}

function Order({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'order' }>; locked: boolean; onSubmit: Submit }) {
  const bank = useMemo(() => shuffle([...ex.words, ...(ex.distractors ?? [])].map((w, k) => ({ w, k }))), [ex]);
  const [picked, setPicked] = useState<number[]>([]);
  const check = () => {
    const out = picked.map((k) => bank.find((b) => b.k === k)!.w);
    onSubmit(out.join(' ') === ex.words.join(' ') ? 'correct' : 'wrong', ex.words.join(' '));
  };
  return (
    <>
      <h3 className="prompt">Bringe die Wörter in die richtige Reihenfolge</h3>
      <p className="source">{ex.prompt}</p>
      <div className="tray" aria-label="Deine Antwort">
        {picked.map((k) => <button key={k} className="chip big" disabled={locked} onClick={() => setPicked(picked.filter((x) => x !== k))}>{bank.find((b) => b.k === k)!.w}</button>)}
      </div>
      <div className="tray bank">
        {bank.filter((b) => !picked.includes(b.k)).map((b) => <button key={b.k} className="chip big" disabled={locked} onClick={() => setPicked([...picked, b.k])}>{b.w}</button>)}
      </div>
      {!locked && <button className="btn primary" disabled={!picked.length} onClick={check}>Prüfen</button>}
    </>
  );
}

function Match({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'match' }>; locked: boolean; onSubmit: Submit }) {
  const right = useMemo(() => shuffle(ex.pairs.map((p, k) => ({ t: p[1], k }))), [ex]);
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState<Record<number, number>>({});
  const [errors, setErrors] = useState(0);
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
      <h3 className="prompt">{ex.prompt}</h3>
      <div className="match">
        <div>{ex.pairs.map((p, k) => <button key={k} disabled={k in done || locked} className={`opt ${left === k ? 'sel' : ''} ${k in done ? 'right' : ''}`} onClick={() => setLeft(k)}>{p[0]}</button>)}</div>
        <div>{right.map((r) => <button key={r.k} disabled={r.k in done || locked} className={`opt ${r.k in done ? 'right' : ''}`} onClick={() => pick(r.k)}>{r.t}</button>)}</div>
      </div>
      <p className="muted">Fehler: {errors}</p>
    </>
  );
}

function Listen({ ex, locked, onSubmit }: { ex: Extract<Exercise, { type: 'listen' }>; locked: boolean; onSubmit: Submit }) {
  const { settings } = useProgress();
  const strict = useStrictAccents();
  const [v, setV] = useState('');
  const [sel, setSel] = useState<number | null>(null);
  const play = (slow = false) => {
    if (ex.audio) { const a = new Audio(ex.audio); a.playbackRate = slow ? 0.7 : 1; void a.play(); }
    else speak(ex.speak, { ...settings, ttsRate: slow ? 0.6 : settings.ttsRate });
  };
  const canPlay = !!ex.audio || ttsSupported();
  return (
    <>
      <h3 className="prompt">{ex.mode === 'dictation' ? 'Höre zu und schreibe, was du hörst' : ex.question}</h3>
      {canPlay ? (
        <div className="row"><button className="btn" onClick={() => play()}>▶ Abspielen</button><button className="btn ghost" onClick={() => play(true)}>🐢 Langsam</button></div>
      ) : <p className="muted">Audio wird von diesem Browser nicht unterstützt. Text: <i>{ex.speak}</i></p>}
      {ex.mode === 'dictation' ? (
        <>
          <textarea className="input" rows={2} value={v} disabled={locked} spellCheck={false} onChange={(e) => setV(e.target.value)} />
          <AccentBar />
          {!locked && <button className="btn primary" disabled={!v.trim()} onClick={() => onSubmit(checkText(v, ex.answers ?? [ex.speak], strict), (ex.answers ?? [ex.speak])[0], slipsFor(v, ex.answers ?? [ex.speak]))}>Prüfen</button>}
        </>
      ) : (
        <>
          <div className="options">{ex.options!.map((o, k) => (
            <button key={k} disabled={locked} className={`opt ${sel === k ? 'sel' : ''} ${locked && k === ex.answer ? 'right' : ''}`} onClick={() => setSel(k)}>{o}</button>
          ))}</div>
          {!locked && <button className="btn primary" disabled={sel === null} onClick={() => onSubmit(sel === ex.answer ? 'correct' : 'wrong', ex.options![ex.answer!])}>Prüfen</button>}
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
  const stop = useRef<() => void>(() => {});
  const start = async () => {
    if (!(await requestMic())) return;
    setErr(''); setRec(true);
    stop.current = listen(settings.dialect, {
      onResult: (t) => {
        setHeard(t);
        const s = similarity(t, ex.target);
        onSubmit(s >= 0.85 ? 'correct' : s >= 0.6 ? 'almost' : 'wrong', ex.target);
      },
      onError: setErr, onEnd: () => setRec(false),
    });
  };
  return (
    <>
      <h3 className="prompt">{ex.prompt}</h3>
      <p className="source big">{ex.target} <SrcSpeak text={ex.target} /></p>
      {sttSupported() ? (
        !locked && <button className={`btn primary ${rec ? 'rec' : ''}`} onClick={rec ? () => stop.current() : start}>{rec ? '⏹ Stopp' : '🎤 Sprechen'}</button>
      ) : (
        <>
          <p className="muted">Spracherkennung nicht verfügbar – bewerte dich selbst.</p>
          {!locked && <div className="row"><button className="btn" onClick={() => onSubmit('correct', ex.target)}>Gut gesprochen</button><button className="btn ghost" onClick={() => onSubmit('wrong', ex.target)}>Nochmal üben</button></div>}
        </>
      )}
      {err && <p className="bad-text">{err}</p>}
      {heard !== null && (
        <p className="heard">Erkannt: <i>{heard}</i><br />
          {wordHits(ex.target, heard).map((w, k) => <span key={k} className={w.ok ? 'hit' : 'miss'}>{w.word} </span>)}
        </p>
      )}
    </>
  );
}
