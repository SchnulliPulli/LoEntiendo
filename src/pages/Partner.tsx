import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Buddy, JokeBubble, type Mood } from '../components/Buddy';
import { DIALOGUES, dialogueById, type Dialogue, type Reply } from '../content/dialogues';
import { similarity } from '../lib/normalize';
import { requestMic } from '../lib/consent';
import { sfx } from '../lib/sfx';
import { listen, sttSupported } from '../lib/speech';
import { buddySay, buddyStop } from '../lib/voice';
import { actions, useLevel, useProgress } from '../store';
import { LEVELS } from '../types';
import { TapText } from '../components/TapText';
import { tr } from '../lib/i18n';

const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

interface Msg { who: 'lola' | 'me'; es: string; de?: string; q?: 0 | 1 | 2; why?: string }

export default function Partner() {
  const [sp, setSp] = useSearchParams();
  const [run, setRun] = useState(0);
  const d = dialogueById(sp.get('d') ?? '');
  return d ? <Chat key={`${d.id}-${run}`} d={d} onExit={() => setSp({})} onAgain={() => setRun((n) => n + 1)} /> : <Hub open={(id) => setSp({ d: id })} />;
}

function Hub({ open }: { open: (id: string) => void }) {
  const { dialogues, settings } = useProgress();
  const level = useLevel();
  const sorted = [...DIALOGUES].sort((a, b) => (a.level === level ? -1 : 0) - (b.level === level ? -1 : 0) || LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));
  const academic = settings.style === 'academic';
  const [joking, setJoking] = useState(false);
  return (
    <div className="page">
      {joking && <JokeBubble size={130} onClose={() => setJoking(false)} />}
      <div className="partner-hero">
        {!academic && !joking && <Buddy mood="happy" size={typeof window !== 'undefined' && window.matchMedia('(max-width:760px)').matches ? 84 : 130} />}
        <div>
          <h1>{academic ? tr('Gesprächssimulationen') : <>¡Hablemos! <span className="h1-ico" aria-hidden>💬</span></>}</h1>
          <p className="muted">{academic
            ? tr('Rollenspiele zu Alltag, Studium und Beruf (A1–C2). Wähle eine Antwort oder sprich sie ein – mit Rückmeldung zu Grammatik, Register und Pragmatik.')
            : tr('Übe echte Gespräche mit Lola, deiner Lernpartnerin. Antworte per Klick oder per Mikrofon – sie sagt dir, was gut war und was nicht.')}</p>
          {!academic && settings.jokes !== 'off' && !joking && <button className="btn sm" onClick={() => setJoking(true)}>{tr('😂 Lola, cuéntame un chiste')}</button>}
        </div>
      </div>
      <div className="dlg-grid">
        {sorted.map((x) => {
          const best = dialogues[x.id]?.best;
          return (
            <button key={x.id} className={`card dlg-card ${x.level === level ? 'mine' : ''}`} onClick={() => open(x.id)}>
              <span className="dlg-icon">{x.icon}</span>
              <span className="dlg-txt"><b>{x.title}</b><small>{x.scene}</small></span>
              <span className="dlg-meta"><span className="badge">{x.level}</span>{best !== undefined && <small>{best} %</small>}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Chat({ d, onExit, onAgain }: { d: Dialogue; onExit: () => void; onAgain: () => void }) {
  const { settings } = useProgress();
  const [step, setStep] = useState(0);
  const [msgs, setMsgs] = useState<Msg[]>([{ who: 'lola', es: d.turns[0].es, de: d.turns[0].de }]);
  const [pts, setPts] = useState(0);
  const [mood, setMood] = useState<Mood>('idle');
  const [showDe, setShowDe] = useState(false);
  const [rec, setRec] = useState(false);
  const [heard, setHeard] = useState('');
  const [waiting, setWaiting] = useState(false);
  const done = step >= d.turns.length;
  const opts = useMemo(() => (done ? [] : shuffle(d.turns[step].replies)), [d, step, done]);
  const endRef = useRef<HTMLDivElement>(null);
  const saved = useRef(false);
  const say = (t: string) => { if (settings.sounds) buddySay(t, settings); };

  useEffect(() => { say(d.turns[0].es); return () => buddyStop(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);
  // nach jeder neuen Nachricht bis zu den Antwort-Möglichkeiten (bzw. zum Ergebnis) scrollen
  useEffect(() => {
    const t = window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 60);
    return () => window.clearTimeout(t);
  }, [msgs.length, waiting, done]);

  const max = d.turns.length * 2;
  const score = Math.round((pts / max) * 100);

  function choose(r: Reply, spoken?: string) {
    if (waiting || done) return;
    const turn = d.turns[step];
    const best = turn.replies.find((x) => x.q === 2)!;
    sfx(r.q === 2 ? 'correct' : r.q === 1 ? 'almost' : 'wrong');
    setMood(r.q === 2 ? 'happy' : r.q === 1 ? 'think' : 'sad');
    const mine: Msg = { who: 'me', es: spoken ? `🎤 ${spoken}` : r.es, q: r.q, why: r.q === 2 ? r.why : `${r.why ?? ''}${r.q === 0 ? ` Besser: „${best.es}“` : ''}`.trim() };
    setMsgs((m) => [...m, mine]);
    setPts((p) => p + r.q);
    setWaiting(true);
    const next = step + 1;
    window.setTimeout(() => {
      setWaiting(false);
      setStep(next);
      if (next < d.turns.length) {
        setMood('idle');
        setMsgs((m) => [...m, { who: 'lola', es: d.turns[next].es, de: d.turns[next].de }]);
        say(d.turns[next].es);
      } else {
        const final = Math.round(((pts + r.q) / max) * 100);
        setMood(final >= 80 ? 'cheer' : final >= 50 ? 'happy' : 'think');
        setMsgs((m) => [...m, { who: 'lola', es: d.end.es, de: d.end.de }]);
        say(d.end.es);
        if (!saved.current) { saved.current = true; actions.finishDialogue(d.id, final); actions.addXp(10 + Math.round(final / 10), 'speaking'); sfx('finish'); }
      }
    }, r.q === 2 ? 900 : 1800);
  }

  async function mic() {
    if (rec || !(await requestMic())) return;
    setHeard(''); setRec(true);
    listen(settings.dialect, {
      onResult: (text) => {
        setHeard(text);
        const ranked = [...opts].map((o) => ({ o, s: similarity(text, o.es) })).sort((a, b) => b.s - a.s);
        if (ranked[0] && ranked[0].s >= 0.45) choose(ranked[0].o, text);
        else setHeard(`„${text}“ – nicht eindeutig. Versuch es nochmal oder tippe eine Antwort an.`);
      },
      onError: (m) => setHeard(m),
      onEnd: () => setRec(false),
    });
  }

  return (
    <div className="page chat-page">
      <div className="chat-head">
        <button className="btn ghost sm" onClick={onExit}>{tr('← Alle Gespräche')}</button>
        <span className="badge">{d.level}</span>
        <b className="chat-title">{d.icon} {d.title}</b>
        <label className="chk sm"><input type="checkbox" checked={showDe} onChange={(e) => setShowDe(e.target.checked)} /> DE</label>
      </div>
      <p className="muted small">{d.role} · {d.scene}</p>
      <div className="chat-stage">
        <div className="chat-buddy"><Buddy mood={mood} size={150} /></div>
        <div className="chat-log" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`msg ${m.who} ${m.q !== undefined ? `q${m.q}` : ''}`}>
              <p><TapText text={m.es} />{m.who === 'lola' && <button className="b-btn" onClick={() => buddySay(m.es, settings)} aria-label={tr('Vorlesen')}>🔊</button>}</p>
              {m.who === 'lola' && showDe && m.de && <p className="b-de">{m.de}</p>}
              {m.q !== undefined && <small className="why">{m.q === 2 ? tr('✓ Passt perfekt.') : m.q === 1 ? tr('◐ Verständlich, aber:') : tr('✗ Passt nicht.')} {m.why}</small>}
            </div>
          ))}
          {waiting && <div className="msg lola typing"><span /><span /><span /></div>}
        </div>
      </div>
      {!done ? (
        <div className="chat-answers">
          {opts.map((o) => <button key={o.es} className="btn opt" disabled={waiting} onClick={() => choose(o)}>{o.es}</button>)}
          {sttSupported() && <button className={`btn mic ${rec ? 'rec' : ''}`} disabled={waiting} onClick={mic}>{rec ? tr('● Ich höre zu …') : tr('🎤 Antwort sprechen')}</button>}
          {heard && <p className="muted small">{heard}</p>}
        </div>
      ) : (
        <div className="card chat-end">
          <h2>{score >= 80 ? '¡Fenomenal! 🎉' : score >= 50 ? '¡Bien hecho! 👍' : '¡Sigue practicando! 💪'}</h2>
          <p><b>{score} %</b> {tr('passende Antworten · +')}{10 + Math.round(score / 10)} {tr('XP (Sprechen)')}</p>
          <div className="row">
            <button className="btn" onClick={onAgain}>{tr('Nochmal')}</button>
            <button className="btn ghost" onClick={onExit}>{tr('Anderes Gespräch')}</button>
            <Link className="btn ghost" to="/sprechen">{tr('Aussprache üben')}</Link>
          </div>
        </div>
      )}
      <div ref={endRef} className="chat-end-anchor" />
    </div>
  );
}
