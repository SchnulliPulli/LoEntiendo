import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { itemsOf, RATE, type Block, type Exam, type Item, type Prueba, type Tarea } from '../content/exams/parse';
import { begin, needsAudio, remaining, submit, tareaItems, type Attempt } from '../lib/exam';
import { useImmersive } from '../lib/immersive';
import { countWords } from '../lib/normalize';
import { speak, ttsSupported } from '../lib/speech';
import { useProgress } from '../store';
import { tr } from '../lib/i18n';

const MAX_PLAYS = 2;
const L = (i: number) => String.fromCharCode(65 + i);
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const keep = (e: MouseEvent) => e.preventDefault(); // Handy-Tastatur bleibt offen

/** Zeile „M: …“ / „H: …“: Frauen- bzw. Männerstimme über die Tonhöhe; lange Zeilen satzweise, sonst bricht Chrome ab */
const spokenLines = (lines: string[]) => lines.flatMap((l) => {
  const m = /^([MHN]): (.*)$/.exec(l), who = m?.[1] ?? 'N', text = m?.[2] ?? l;
  return (text.match(/[^.!?…]+[.!?…]+[»”"]?\s*|[^.!?…]+$/g) ?? [text]).map((t) => ({ t: t.trim(), pitch: who === 'M' ? 1.15 : who === 'H' ? 0.8 : 1 })).filter((x) => x.t);
});

/** Spielt Hörtexte ab. Zählt erst, wenn wirklich Ton kommt – sonst wären die zwei Versuche ohne Stimme verbraucht. */
function useClips(rate: number, onHeard: (id: string) => void) {
  const { settings } = useProgress();
  const [now, setNow] = useState<string | null>(null);
  const [dead, setDead] = useState(false);
  const run = useRef(0);
  const halt = useCallback(() => { run.current++; window.speechSynthesis?.cancel(); setNow(null); }, []);
  useEffect(() => halt, [halt]);
  const play = (id: string, lines: string[]) => {
    const me = ++run.current, parts = spokenLines(lines);
    let heard = false;
    setDead(false); setNow(id);
    const fail = () => { if (run.current === me && !heard) { halt(); setDead(true); } };
    const watch = window.setTimeout(fail, 6000);
    const step = (i: number) => {
      if (run.current !== me) return;
      if (i >= parts.length) { setNow(null); return; }
      speak(parts[i].t, { ...settings, ttsRate: rate }, () => { if (!heard) { window.clearTimeout(watch); fail(); } else window.setTimeout(() => step(i + 1), 250); }, {
        pitch: parts[i].pitch, onStart: () => { if (!heard && run.current === me) { heard = true; window.clearTimeout(watch); onHeard(id); } },
      });
    };
    step(0);
  };
  return { now, dead, play, halt };
}
type Clips = ReturnType<typeof useClips>;

function PlayButton({ id, lines, clips, plays }: { id: string; lines: string[]; clips: Clips; plays: number }) {
  const on = clips.now === id, left = MAX_PLAYS - plays;
  return (
    <button type="button" className="btn xm-play" disabled={on || clips.now !== null || left <= 0} onMouseDown={keep} onClick={() => clips.play(id, lines)}>
      {on ? tr('🔊 Läuft …') : left <= 0 ? tr('✓ 2× gehört') : `${tr('▶ Anhören')} (${left}×)`}
    </button>
  );
}

const Marked = ({ text, items, ans, opts }: { text: string; items: Item[]; ans: Attempt['ans']; opts: string[] }) => (
  <>{text.split(/(\[\d+\])/).map((s, i) => {
    if (!/^\[\d+\]$/.test(s)) return s;
    const it = items.find((x) => x.q === s), a = it && ans[it.id];
    return <b key={i} className="xm-gap">{s.slice(1, -1)}{a !== undefined && a >= 0 ? ` ${opts.length ? L(a) : it!.o![a]}` : ''}</b>;
  })}</>
);

function Options({ t, it, value, pick }: { t: Tarea; it: Item; value?: number; pick: (n: number) => void }) {
  const list = it.o ?? t.opts;
  const letters = !it.o;
  return (
    <div className={letters ? 'xm-row abc' : t.mode === 'gap' ? 'xm-row' : 'xm-opts'} role="radiogroup" aria-label={it.q}>
      {list.map((o, i) => <button key={i} type="button" role="radio" aria-checked={value === i} className={`xm-opt ${value === i ? 'on' : ''}`} onClick={() => pick(value === i ? -1 : i)}>{letters ? L(i) : o}</button>)}
    </div>
  );
}

function BlockView({ t, b, a, clips, pick }: { t: Tarea; b: Block; a: Attempt; clips: Clips; pick: (id: string, n: number) => void }) {
  const items = tareaItems(t);
  return (
    <div className="card xm-block">
      {b.title && <h3>{b.title}</h3>}
      {t.audio ? <PlayButton id={b.id} lines={b.lines} clips={clips} plays={a.plays[b.id] ?? 0} />
        : b.lines.map((l, i) => <p key={i} lang="es"><Marked text={l} items={items} ans={a.ans} opts={t.opts} /></p>)}
      {b.items.map((it) => (
        <div key={it.id} className={`xm-item ${it.o && t.mode === 'gap' ? 'line' : ''}`}>
          <p className="xm-q" lang="es">{it.q}</p>
          <Options t={t} it={it} value={a.ans[it.id]} pick={(n) => pick(it.id, n)} />
        </div>
      ))}
    </div>
  );
}

export const recordings = new Map<string, string>();
function Recorder({ id }: { id: string }) {
  const [on, setOn] = useState(false);
  const [err, setErr] = useState(false);
  const [url, setUrl] = useState(recordings.get(id));
  const mr = useRef<MediaRecorder | null>(null);
  useEffect(() => () => { if (mr.current?.state === 'recording') mr.current.stop(); }, []);
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(stream), chunks: Blob[] = [];
      m.ondataavailable = (e) => chunks.push(e.data);
      m.onstop = () => { stream.getTracks().forEach((t) => t.stop()); const u = URL.createObjectURL(new Blob(chunks, { type: m.mimeType })); recordings.set(id, u); setUrl(u); setOn(false); };
      m.start(); mr.current = m; setOn(true); setErr(false);
    } catch { setErr(true); }
  };
  return <div className="row">
    <button type="button" className={`chip ${on ? 'on' : ''}`} onClick={() => (on ? mr.current?.stop() : void start())}>{on ? tr('⏹ Aufnahme stoppen') : url ? tr('⏺ Neu aufnehmen') : tr('⏺ Aufnehmen')}</button>
    {url && !on && <span className="muted small">{tr('✓ aufgenommen')}</span>}
    {err && <span className="muted small">{tr('Mikrofon nicht verfügbar.')}</span>}
  </div>;
}

function Write({ p, tab, a, clips, set }: { p: Prueba; tab: number; a: Attempt; clips: Clips; set: (id: string, t: string) => void }) {
  const w = p.write[tab], text = a.texts[w.id] ?? '', n = countWords(text);
  const ta = useRef<HTMLTextAreaElement>(null);
  const put = (c: string) => {
    const el = ta.current; if (!el) return;
    const s = el.selectionStart, next = text.slice(0, s) + c + text.slice(el.selectionEnd);
    set(w.id, next); requestAnimationFrame(() => { el.focus(); el.setSelectionRange(s + 1, s + 1); });
  };
  return <>
    <div className="card xm-block">
      <p lang="es"><b>{w.instr}</b></p>
      {w.audio.length > 0 && (a.mute ? w.audio.map((l, i) => <p key={i} lang="es">{l.replace(/^[MHN]: /, '')}</p>) : <PlayButton id={w.id} lines={w.audio} clips={clips} plays={a.plays[w.id] ?? 0} />)}
      {w.lines.map((l, i) => <p key={i} lang="es" className="xm-src">{l}</p>)}
      <ul lang="es">{w.points.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
    <textarea ref={ta} className="input editor" rows={10} lang="es" spellCheck={false} value={text} onChange={(e) => set(w.id, e.target.value)} aria-label={`Tarea ${tab + 1}`} placeholder="Escriba aquí…" />
    <div className="char-bar">{'áéíóúñü¿¡'.split('').map((c) => <button key={c} type="button" className="chip" onMouseDown={keep} onClick={() => put(c)}>{c}</button>)}</div>
    <p className={n >= w.min && n <= w.max ? 'ok-text' : 'muted'}>{n} {tr('Wörter')} ({tr('Ziel {a}–{b}', { a: w.min, b: w.max })})</p>
  </>;
}

function Intro({ e, p, a, start, mute, cancel }: { e: Exam; p: Prueba; a: Attempt; start: () => void; mute: (m: boolean) => void; cancel: () => void }) {
  const audio = needsAudio(p);
  const [heard, setHeard] = useState<'no' | 'yes' | 'dead'>(ttsSupported() ? 'no' : 'dead');
  const clips = useClips(RATE[e.level], () => { setHeard('yes'); mute(false); });
  const state = clips.dead ? 'dead' : heard;
  const items = itemsOf(p).length;
  return <>
    <p className="muted">DELE {e.level} · {tr('Probeprüfung')} · {tr('Teil {a} von {b}', { a: a.i + 1, b: a.keys.length })}</p>
    <h1 lang="es">{p.name}</h1>
    <div className="card">
      <p className="xm-facts">⏱ <b>{p.prep ? `${p.prep} + ${p.min}` : p.min} min</b> · {items ? tr('{n} Fragen', { n: items }) : `${p.write.length || p.speak.length} ${tr('Aufgaben')}`} · {p.max.toFixed(p.max % 1 ? 1 : 0)} {tr('Punkte')}</p>
      <ul>
        {p.short && <li>{tr('Kurzfassung: {a} von {b} Fragen, Zeit im gleichen Verhältnis gekürzt (Original {m} Minuten).', { a: p.short.items, b: p.short.officialItems, m: p.short.officialMin })}</li>}
        {items > 0 && <li>{tr('Lösungen siehst du erst am Ende. Falsche Antworten geben keinen Abzug – lass nichts leer.')}</li>}
        {p.tareas.some((t) => t.audio) && <li>{tr('Jede Aufnahme kannst du zweimal hören, das Tempo ist fest.')}</li>}
        {p.write.length > 0 && <li>{tr('Keine Hilfen und keine Korrektur, bis du abgibst.')}</li>}
        {p.prep && <li>{tr('Erst Vorbereitung mit Notizen, dann sprichst du laut. Nimm dich auf, damit du dich danach einschätzen kannst.')}</li>}
        <li>{tr('Die Uhr läuft weiter, auch wenn du die App verlässt. Pause ist nur zwischen den Teilen möglich.')}</li>
      </ul>
      {audio && <div className="xm-sound">
        <button type="button" className="btn" disabled={clips.now !== null} onClick={() => clips.play('test', ['M: Hola. Esta es una prueba de sonido.'])}>{tr('🔊 Tonprobe')}</button>
        {state === 'yes' && <p className="ok-text">{tr('Ton läuft. Wenn du nichts hörst, stelle das Handy lauter.')}</p>}
        {state === 'no' && <p className="muted small">{tr('Mach zuerst die Tonprobe.')}</p>}
        {state === 'dead' && <p className="warn-text">{tr('Keine spanische Stimme gefunden. Du kannst ohne Ton weitermachen, aber der Hörteil wird nicht gewertet.')}</p>}
      </div>}
    </div>
    {audio && state === 'dead'
      ? <button className="btn primary xm-big" onClick={() => { mute(true); start(); }}>{tr('Ohne Ton starten')}</button>
      : <button className="btn primary xm-big" disabled={audio && (state !== 'yes' || clips.now !== null)} onClick={start}>{p.prep ? tr('Vorbereitung starten') : tr('Zeit starten')}</button>}
    <p className="center"><button className="btn ghost" onClick={cancel}>{tr('Prüfung abbrechen')}</button></p>
  </>;
}

const CRIT = [
  { k: 'Aufgabe erfüllt', w: ['kaum etwas behandelt', 'einige Punkte fehlen', 'alle Punkte, teils knapp', 'alle Punkte klar und ausführlich'] },
  { k: 'Aufbau und Zusammenhang', w: ['einzelne Wörter', 'einfache Reihung', 'gut verbunden', 'klar gegliedert, flüssig'] },
  { k: 'Richtigkeit', w: ['kaum verständlich', 'viele Fehler', 'wenige Fehler, gut verständlich', 'fast fehlerfrei für das Niveau'] },
  { k: 'Wortschatz und Ausdruck', w: ['sehr begrenzt', 'reicht knapp', 'passend', 'vielfältig und treffend'] },
];
export const CRIT_KEYS = CRIT.flatMap((c) => [c.k, ...c.w]);

function Rate({ e, a, patch, finish }: { e: Exam; a: Attempt; patch: (x: Partial<Attempt>) => void; finish: () => void }) {
  const ps = e.pruebas.filter((p) => a.keys.includes(p.key) && (p.write.length || p.speak.length));
  const need = ps.filter((p) => p.speak.length || p.write.some((w) => (a.texts[w.id] ?? '').trim()));
  const missing = need.some((p) => [0, 1, 2, 3].some((i) => (a.rate[p.key]?.[i] ?? -1) < 0));
  return <>
    <h1>{tr('Schätze dich ein')}</h1>
    <p className="lead">{tr('Schreiben und Sprechen kann die App nicht zuverlässig benoten. Lies deine Texte noch einmal, höre deine Aufnahmen an und sei ehrlich – oder bitte eine Lehrkraft.')}</p>
    {ps.map((p) => (
      <div key={p.key} className="card xm-block">
        <h3 lang="es">{p.name}</h3>
        {p.write.map((w, i) => <details key={w.id}><summary>Tarea {i + 1} · {countWords(a.texts[w.id] ?? '')} {tr('Wörter')} ({w.min}–{w.max})</summary><p className="xm-mine" lang="es">{a.texts[w.id] || tr('(leer)')}</p></details>)}
        {p.speak.map((s) => recordings.get(s.id) && <div key={s.id}><p className="small">{s.title}</p><audio controls src={recordings.get(s.id)} /></div>)}
        {!need.includes(p) ? <p className="muted">{tr('Nichts geschrieben: 0 Punkte.')}</p> : CRIT.map((c, ci) => {
          const v = a.rate[p.key]?.[ci] ?? -1;
          return <div key={c.k} className="xm-item"><p className="xm-q">{tr(c.k)}{v >= 0 && <span className="muted"> · {tr(c.w[v])}</span>}</p>
            <div className="xm-row">{[0, 1, 2, 3].map((n) => <button key={n} type="button" className={`xm-opt ${v === n ? 'on' : ''}`} title={tr(c.w[n])} aria-label={`${n}: ${tr(c.w[n])}`} onClick={() => { const r = [0, 1, 2, 3].map((i) => a.rate[p.key]?.[i] ?? -1); r[ci] = n; patch({ rate: { ...a.rate, [p.key]: r } }); }}>{n}</button>)}</div></div>;
        })}
      </div>
    ))}
    <button className="btn primary xm-big" onClick={finish}>{missing ? tr('Ohne vollständige Einschätzung auswerten') : tr('Auswerten')}</button>
  </>;
}

export function ExamRun({ e, a, save: store, onDone, onCancel }: { e: Exam; a: Attempt; save: (a: Attempt) => void; onDone: (a: Attempt) => void; onCancel: () => void }) {
  const p = e.pruebas.find((x) => x.key === a.keys[a.i])!;
  const cur = useRef(a); cur.current = a;
  // sofort merken: zwei Änderungen in einem Tipp (z. B. „Ohne Ton“ + Start) dürfen sich nicht überschreiben
  const save = useCallback((x: Attempt) => { cur.current = x; store(x); }, [store]);
  const patch = (x: Partial<Attempt>) => save({ ...cur.current, ...x });
  const live = a.phase === 'run' || a.phase === 'prep';
  useImmersive(p.key === 'escuchar' ? 'listen' : p.key === 'hablar' ? 'speak' : 'read', live);
  useEffect(() => { document.documentElement.classList.toggle('exam', live); return () => document.documentElement.classList.remove('exam'); }, [live]);
  const clips = useClips(RATE[e.level], (id) => patch({ plays: { ...cur.current.plays, [id]: (cur.current.plays[id] ?? 0) + 1 } }));
  const [tab, setTab] = useState(0);
  const [left, setLeft] = useState(() => remaining(a, Date.now()));
  const [ask, setAsk] = useState(false);
  const [timeUp, setTimeUp] = useState(false);

  const hand = useCallback((byTime: boolean) => {
    const x = cur.current, now = Date.now();
    clips.halt(); setAsk(false); setTab(0); window.scrollTo(0, 0);
    if (x.phase === 'prep') { const pr = e.pruebas.find((q) => q.key === x.keys[x.i])!; save(begin(x, pr, now)); return; }
    setTimeUp(byTime);
    const n = submit(x, now);
    if (n.phase === 'done') onDone(n); else save(n);
  }, [clips.halt, e, onDone, save]);

  useEffect(() => {
    if (!live) return;
    const tick = () => { const r = remaining(cur.current, Date.now()); setLeft(r); if (r <= 0) hand(true); };
    tick();
    const t = window.setInterval(tick, 500);
    document.addEventListener('visibilitychange', tick);
    return () => { window.clearInterval(t); document.removeEventListener('visibilitychange', tick); };
  }, [live, a.deadline, hand]);

  const n = p.tareas.length || p.write.length || p.speak.length;
  const done = useMemo(() => p.tareas.length ? p.tareas.map((t) => tareaItems(t).every((i) => (a.ans[i.id] ?? -1) >= 0)) : p.write.length ? p.write.map((w) => countWords(a.texts[w.id] ?? '') >= w.min) : p.speak.map((s) => recordings.has(s.id)), [p, a.ans, a.texts, tab, left]);
  const open = itemsOf(p).filter((i) => (a.ans[i.id] ?? -1) < 0).length;

  if (a.phase === 'rate') return <>{timeUp && <TimeUp />}<Rate e={e} a={a} patch={patch} finish={() => onDone({ ...cur.current, phase: 'done' })} /></>;
  if (a.phase === 'intro') return <>{timeUp && <TimeUp />}<Intro key={p.key} e={e} p={p} a={a} mute={(m) => patch({ mute: m })} cancel={onCancel}
    start={() => { setTimeUp(false); setTab(0); window.scrollTo(0, 0); const x = begin(cur.current, p, Date.now()); setLeft(remaining(x, Date.now())); save(x); }} /></>;

  const i = Math.min(tab, n - 1), t = p.tareas[i];
  const go = (k: number) => { setTab(k); window.scrollTo(0, 0); };
  return (
    <div className="xm">
      <div className="xm-head">
        <span className={`hud-pill ${left < 120 ? 'warn' : ''}`} role="timer">⏱ {mmss(left)}</span>
        <div className={`xm-tabs ${n > 3 ? 'many' : ''}`}>{Array.from({ length: n }, (_, k) => <button key={k} type="button" className={`${k === i ? 'on' : ''} ${done[k] ? 'done' : ''}`} aria-label={`Tarea ${k + 1}`} onMouseDown={keep} onClick={() => go(k)}>{done[k] ? '✓' : ''}{k + 1}</button>)}</div>
      </div>
      {a.phase === 'prep' && <div className="notice">{tr('Vorbereitungszeit: Mach dir Stichpunkte zu allen Aufgaben. Noch nicht sprechen.')}</div>}
      {clips.dead && <div className="notice">{tr('Es kam kein Ton. Der Versuch wurde nicht gezählt – tippe noch einmal.')}</div>}
      {t && <>
        <p className="xm-instr" lang="es"><b>Tarea {i + 1}.</b> {t.instr}</p>
        {t.opts.length > 0 && <div className="card xm-list" lang="es">{t.opts.map((o, k) => <p key={k}><b>{L(k)}</b> <span>{o}</span></p>)}</div>}
        {t.audio && a.mute ? <div className="notice">{tr('Ohne Ton nicht lösbar – diese Aufgabe zählt nicht.')}</div>
          : t.blocks.map((b) => <BlockView key={b.id} t={t} b={b} a={a} clips={clips} pick={(id, v) => patch({ ans: { ...cur.current.ans, [id]: v } })} />)}
      </>}
      {p.write.length > 0 && <Write key={p.write[i].id} p={p} tab={i} a={a} clips={clips} set={(id, x) => patch({ texts: { ...cur.current.texts, [id]: x } })} />}
      {p.speak.length > 0 && <div className="card xm-block" key={p.speak[i].id}>
        <p lang="es"><b>{p.speak[i].title}</b></p><ul lang="es">{p.speak[i].points.map((x) => <li key={x}>{x}</li>)}</ul>
        <textarea className="input" rows={3} lang="es" value={a.texts[p.speak[i].id] ?? ''} readOnly={a.phase === 'run'} placeholder={tr('Notizen')} aria-label={tr('Notizen')} onChange={(x) => patch({ texts: { ...cur.current.texts, [p.speak[i].id]: x.target.value } })} />
        {a.phase === 'run' && <Recorder id={p.speak[i].id} />}
      </div>}
      {ask ? <div className="card center">
        <p><b>{open > 0 ? tr('{n} Fragen sind noch offen. Trotzdem abgeben?', { n: open }) : tr('Teil abgeben? Danach kannst du nichts mehr ändern.')}</b></p>
        <div className="row center"><button className="btn primary" onClick={() => hand(false)}>{tr('Abgeben')}</button><button className="btn" onClick={() => setAsk(false)}>{tr('Weiterarbeiten')}</button></div>
      </div> : <div className="row xm-foot">
        {i > 0 && <button className="btn" onClick={() => go(i - 1)}>← Tarea {i}</button>}
        {i + 1 < n ? <button className="btn primary" onClick={() => go(i + 1)}>Tarea {i + 2} →</button>
          : a.phase === 'prep' ? <button className="btn primary" onClick={() => hand(false)}>{tr('Jetzt sprechen')}</button>
          : <button className="btn primary" onClick={() => setAsk(true)}>{tr('Teil abgeben')}</button>}
      </div>}
    </div>
  );
}
const TimeUp = () => <div className="notice">{tr('⏰ Zeit ist um. Der Teil wurde automatisch abgegeben.')}</div>;

