import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExamRun, mmss } from '../components/ExamRun';
import { LevelTabs } from '../components/LevelTabs';
import { FORMAT, itemsOf, loadExam, setsOf, versionOf, type Exam, type PruebaKey, type Tarea } from '../content/exams/parse';
import { grade, loadAttempt, newAttempt, nextSet, outdated, storeAttempt, verdict, type Attempt } from '../lib/exam';
import { checkText } from '../lib/textcheck';
import { countWords } from '../lib/normalize';
import { markup } from './Writing';
import { actions, useLevel, useProgress } from '../store';
import { LEVELS, type ExamPart, type ExamResult, type Level } from '../types';
import { locale, tr } from '../lib/i18n';

const ICON: Record<string, string> = { leer: '📰', escuchar: '🎧', escribir: '✍️', hablar: '🎤' };
const TRAIN: Record<string, string> = { leer: '/lesen', escuchar: '/hoeren', escribir: '/schreiben', hablar: '/sprechen' };
const num = (n: number) => n.toLocaleString(locale(), { maximumFractionDigits: 1 });

export default function Exams() {
  const p = useProgress();
  const [a, setA] = useState<Attempt | null>(loadAttempt);
  const [lvl, setLvl] = useState<Level>(useLevel());
  const [exam, setExam] = useState<Exam | null>(null);
  const [failed, setFailed] = useState(false);
  const [review, setReview] = useState(false);
  const [set, setSet] = useState(() => nextSet(p.exams, lvl, setsOf(lvl)));
  const act = a && (a.phase !== 'done' || review) ? a : null; // laufender oder gerade angesehener Versuch bestimmt, welche Prüfung geladen wird
  const want = act?.level ?? lvl, wantSet = act ? act.set ?? 1 : set;
  useEffect(() => { let on = true; setFailed(false); loadExam(want, wantSet).then((e) => { if (on) setExam(e); }).catch(() => { if (on) setFailed(true); }); return () => { on = false; }; }, [want, wantSet]);
  const save = useCallback((x: Attempt | null) => { storeAttempt(x); setA(x); }, []);
  const e = exam?.level === want && exam.set === wantSet ? exam : null;
  const old = !!(act && e && outdated(act, versionOf(e)));
  const [replaced, setReplaced] = useState(false);
  useEffect(() => { if (!old || !a) return; if (a.phase !== 'done') setReplaced(true); save(null); }, [old, a, save]);

  const finish = useCallback((x: Attempt) => {
    if (!e) return;
    const parts = grade(x, e);
    save(x);
    actions.saveExam({ id: x.id, level: x.level, set: x.set, at: x.at, parts });
    e.pruebas.filter((q) => x.keys.includes(q.key)).forEach((q) => q.write.forEach((w, i) => { const text = (x.texts[w.id] ?? '').trim(); if (text) actions.saveWriting({ taskId: `exam-${x.level}.${x.set ?? 1}-w${i + 1}`, text, words: countWords(text) }); }));
    const skill = { leer: 'reading', escuchar: 'listening', escribir: 'writing', hablar: 'speaking' } as const;
    parts.forEach((r) => { const xp = r.self ? (r.pts ? 20 : 0) : r.got * 2; if (xp) actions.addXp(xp, skill[r.key as PruebaKey]); });
    setReview(true); window.scrollTo(0, 0);
  }, [e, save]);

  if (failed) return <div className="card warn">{tr('Die Prüfung konnte nicht geladen werden. Prüfe deine Internetverbindung und öffne die Seite neu.')}</div>;
  if (!e || old) return <p className="muted">…</p>;
  if (a && a.phase !== 'done') return <ExamRun key={a.id} e={e} a={a} save={save} onDone={finish} onCancel={() => { if (confirm(tr('Prüfung abbrechen? Deine Antworten gehen verloren.'))) save(null); }} />;
  if (a && review) return <Outcome e={e} a={a} parts={grade(a, e)} back={() => { setReview(false); setLvl(a.level); setSet(nextSet(p.exams, a.level, setsOf(a.level))); window.scrollTo(0, 0); }} />;

  const start = (keys: PruebaKey[]) => { setReview(false); save(newAttempt(lvl, keys, Date.now(), versionOf(e), set)); window.scrollTo(0, 0); };
  const show = a && a.level === lvl;
  const pickLevel = (l: Level | 'all') => { if (l === 'all') return; setLvl(l); setSet(nextSet(p.exams, l, setsOf(l))); };
  const total = e.pruebas.reduce((s, x) => s + x.min + (x.prep ?? 0), 0);
  const past = (p.exams ?? []).filter((r) => r.level === lvl).slice(0, 8);
  return (
    <>
      <h1>{tr('DELE-Probeprüfung')}</h1>
      <p className="lead">{tr('Teste dich unter Prüfungsbedingungen: feste Zeit, keine Hilfen, Auswertung am Ende.')}</p>
      {replaced && <div className="notice">{tr('Die Prüfung wurde erweitert. Dein angefangener Versuch passt nicht mehr dazu – bitte starte neu.')}</div>}
      <LevelTabs value={lvl} onChange={pickLevel} />
      {setsOf(lvl) > 1 && <div className="tabs small xm-sets">{Array.from({ length: setsOf(lvl) }, (_, i) => <button key={i} className={set === i + 1 ? 'on' : ''} aria-pressed={set === i + 1} onClick={() => setSet(i + 1)}>{tr('Fassung {n}', { n: i + 1 })}{(p.exams ?? []).some((r) => r.level === lvl && (r.set ?? 1) === i + 1) ? ' ✓' : ''}</button>)}</div>}
      <button className="btn primary xm-big" onClick={() => start(e.pruebas.map((x) => x.key))}>{tr('Ganze Prüfung starten')} · {tr('ca. {n} min', { n: total })}</button>
      <h2>{tr('Oder nur ein Teil')}</h2>
      <div className="list">{e.pruebas.map((x) => (
        <button key={x.key} className="card row-item" onClick={() => start([x.key])}>
          <span className="emoji">{ICON[x.key]}</span>
          <div><b lang="es">{x.name}</b><div className="muted">{x.prep ? `${x.prep} + ${x.min}` : x.min} min · {itemsOf(x).length ? tr('{n} Fragen', { n: itemsOf(x).length }) : `${x.write.length || x.speak.length} ${tr('Aufgaben')}`}</div></div><span>›</span></button>
      ))}</div>
      {past.length > 0 && <><h2>{tr('Deine Ergebnisse')}</h2>
        {show && <button className="btn" onClick={() => { setReview(true); window.scrollTo(0, 0); }}>{tr('Letzte Auswertung ansehen')}</button>}
        <div className="list">{past.map((r) => <Past key={r.id} r={r} e={e} />)}</div></>}
      <details className="card"><summary><b>{tr('So läuft die echte Prüfung ab')}</b></summary>
        <div className="tablewrap"><table><thead><tr><th>{tr('Niveau')}</th><th>Leer</th><th>Escuchar</th><th>Escribir</th><th>Hablar</th></tr></thead>
          <tbody>{LEVELS.map((l) => { const f = FORMAT[l]; return <tr key={l}><td><b>{l}</b></td>{l === 'C2' ? <td colSpan={2}>{f.leer[0]} min</td> : <><td>{f.leer[0]} min</td><td>{f.escuchar[0]} min</td></>}<td>{f.escribir} min</td><td>{f.hablar[0]} + {f.hablar[1]} min</td></tr>; })}</tbody></table></div>
        <p className="muted small">{tr('Hablar: Vorbereitung + Gespräch. Zeiten nach den Leitfäden des Instituto Cervantes; bitte vor der Anmeldung dort prüfen.')}</p>
        <p className="small">{tr('A1–C1: 100 Punkte in zwei Gruppen (Lesen + Schreiben, Hören + Sprechen). Bestanden ab 30 von 50 Punkten in jeder Gruppe. C2: drei Teile, in jedem mindestens 20 von 33,3 Punkten.')}</p>
        <p className="small">{tr('Das DELE gilt unbegrenzt. SIELE ist die Online-Prüfung mit fünf Jahren Gültigkeit; DELE Escolar richtet sich an Jugendliche.')}</p>
      </details>
      <p className="muted small">{tr('Inoffizielle Übungsprüfung mit eigenen Texten und Aufgaben, nicht vom Instituto Cervantes. Das Ergebnis ist eine Orientierung, keine Vorhersage.')}</p>
    </>
  );
}

const clip = (s: string) => (s.length > 60 ? `${s.slice(0, 55).replace(/\s+\S*$/, '')} …` : s);
const badge = (v: boolean | null) => v === true ? 'APTO' : v === false ? 'NO APTO' : '–';
function Past({ r, e }: { r: ExamResult; e: Exam }) {
  const v = verdict(r, e);
  return <div className="card row-item"><span className={`badge ${v.pass === true ? 'good' : 'alt'}`}>{v.pass === null ? tr('Teil') : badge(v.pass)}</span>
    <div><b>{new Date(r.at).toLocaleDateString(locale())}{setsOf(r.level) > 1 ? ` · ${tr('Fassung {n}', { n: r.set ?? 1 })}` : ''}</b><div className="muted">{r.parts.map((x) => `${ICON[x.key]} ${x.pts === null ? '–' : `${num(x.pts)}/${num(x.max)}`}`).join(' · ')}</div></div></div>;
}

function Outcome({ e, a, parts, back }: { e: Exam; a: Attempt; parts: ExamPart[]; back: () => void }) {
  const v = verdict({ parts }, e);
  const full = a.keys.length === e.pruebas.length;
  const worst = [...parts].filter((x) => x.pts !== null).sort((x, y) => x.pts! / x.max - y.pts! / y.max)[0];
  const self = parts.some((x) => x.self && x.pts !== null);
  return (
    <>
      <h1>{tr('Auswertung')} <span className="badge">{e.level}</span></h1>
      {full && <div className={`card center xm-verdict ${v.pass === true ? 'yes' : v.pass === false ? 'no' : ''}`}>
        <b className="big">{v.pass === null ? tr('Keine Gesamtwertung') : badge(v.pass)}</b>
        <p>{v.pass === null ? tr('Mindestens ein Teil wurde nicht gewertet.') : v.pass ? tr('Bestanden: {n} von 100 Punkten.', { n: num(v.total!) }) : tr('Noch nicht bestanden – in mindestens einer Gruppe fehlen Punkte.')}</p>
        {self && <p className="muted small">{tr('Enthält deine Selbsteinschätzung bei Schreiben und Sprechen.')}</p>}
      </div>}
      <div className="card xm-block">
        {parts.map((x) => <div key={x.key} className="xm-part">
          <div><span>{ICON[x.key]} <span lang="es">{e.pruebas.find((q) => q.key === x.key)!.name}</span></span><b>{x.pts === null ? '–' : num(x.pts)} / {num(x.max)}</b></div>
          <div className="meter"><span style={{ width: `${x.pts === null ? 0 : (x.pts / x.max) * 100}%` }} /></div>
          <small className="muted">{x.self ? (x.pts === null ? tr('nicht eingeschätzt') : tr('Selbsteinschätzung')) : tr('{a} von {b} richtig', { a: x.got, b: x.total })}{x.nv ? ` · ${tr('ohne Ton, nicht gewertet')}` : ''} · {tr('Zeit')} {mmss(x.sec)}</small>
        </div>)}
        {full && v.groups.map((g) => g.pts !== null && <p key={g.name} className={g.ok ? 'ok-text' : 'bad-text'}>{g.ok ? '✓' : '✗'} {tr(g.name)}: {num(g.pts)} / {num(g.max)} ({tr('nötig {n}', { n: g.pass })})</p>)}
      </div>
      {worst && worst.pts! / worst.max < 0.8 && <Link className="btn" to={TRAIN[worst.key]}>{ICON[worst.key]} {tr('Schwächsten Teil üben')}</Link>}
      {e.pruebas.filter((q) => a.keys.includes(q.key)).map((q) => <div key={q.key}>
        {(q.tareas.length > 0 || q.write.length > 0) && <h2 lang="es">{q.name}</h2>}
        {q.tareas.map((t, i) => <TareaReview key={t.id} t={t} n={i + 1} a={a} />)}
        {q.write.map((w, i) => <WriteReview key={w.id} n={i + 1} text={a.texts[w.id] ?? ''} min={w.min} max={w.max} />)}
      </div>)}
      <button className="btn primary xm-big" onClick={back}>{tr('Zurück zur Übersicht')}</button>
    </>
  );
}

function TareaReview({ t, n, a }: { t: Tarea; n: number; a: Attempt }) {
  const items = t.blocks.flatMap((b) => b.items);
  if (t.audio && a.mute) return null;
  const right = items.filter((i) => a.ans[i.id] === i.answer).length;
  const name = (i: typeof items[number], k: number) => k < 0 ? tr('keine Antwort') : i.o ? i.o[k] : `${String.fromCharCode(65 + k)}. ${t.opts[k]}`;
  return (
    <details className="card xm-block"><summary><b>Tarea {n}</b> · {right}/{items.length}</summary>
      {t.blocks.map((b) => <div key={b.id}>
        <details className="xm-text"><summary>{t.audio ? tr('Hörtext') : tr('Text')}{b.title ? `: ${b.title}` : ''}</summary>{(b.lines.length ? b.lines : t.opts).map((l, i) => <p key={i} lang="es">{l.replace(/^N: /, '').replace(/^([MH]): /, '– ')}</p>)}</details>
        {b.items.map((it) => { const v = a.ans[it.id] ?? -1, ok = v === it.answer; return (
          <div key={it.id} className="xm-rev"><p lang="es"><b className={ok ? 'ok-text' : 'bad-text'}>{ok ? '✓' : '✗'}</b> {it.q}</p>
            {!ok && <p className="small">{tr('Deine Antwort:')} <s lang="es">{clip(name(it, v))}</s></p>}
            <p className="small">{tr('Lösung:')} <b lang="es">{name(it, it.answer)}</b></p>
            {it.proof && <p className="muted small" lang="es">«{it.proof}»</p>}{it.why && <p className="muted small">{it.why}</p>}</div>); })}
      </div>)}
    </details>
  );
}

function WriteReview({ n, text, min, max }: { n: number; text: string; min: number; max: number }) {
  if (!text.trim()) return null;
  const issues = checkText(text), w = countWords(text);
  return (
    <details className="card xm-block"><summary><b>Tarea {n}</b> · {w} {tr('Wörter')} ({min}–{max})</summary>
      <p className="tc-preview" lang="es">{markup(text, issues)}</p>
      {issues.length === 0 ? <p className="ok-text">{tr('Der Textprüfer hat nichts gefunden. Er erkennt Akzente, Zeichensetzung und typische Fehler, aber nicht jede Grammatik.')}</p>
        : <ul className="tc-list">{issues.map((is, k) => <li key={k} className={is.sure ? '' : 'hint'}><s>{is.found}</s>{is.fix !== undefined && <> → <b>{is.fix || tr('(löschen)')}</b></>}<br /><small className="muted">{is.why}</small></li>)}</ul>}
    </details>
  );
}
