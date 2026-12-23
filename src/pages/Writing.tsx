import { useEffect, useMemo, useState } from 'react';
import { LevelTabs } from '../components/LevelTabs';
import { WRITING_TASKS } from '../content/writing';
import { countWords } from '../lib/normalize';
import { applyFix, checkText, textStats, type Issue } from '../lib/textcheck';
import { actions, strictAccentsFor, useLevel, useProgress } from '../store';
import type { Level, WritingTask } from '../types';
import { locale, tr } from '../lib/i18n';

const FREE: WritingTask = { id: 'libre', level: 'A1', title: 'Freies Schreiben', prompt: 'Schreib, was du willst: Tagebuch, Hausaufgabe aus dem Kurs, eine Nachricht … Der Textprüfer hilft dir bei Akzenten und Zeichensetzung.', type: 'narración', minWords: 1, maxWords: 2000, checklist: ['Ich habe den Text einmal laut gelesen.', 'Alle Fragen haben ¿…? und Ausrufe ¡…!', 'Ich habe Konnektoren benutzt.'] };
const draftKey = (id: string) => `loentiendo:draft:${id}`;
const KIND: Record<Issue['kind'], string> = { akzent: 'Akzent', rechtschreibung: 'Rechtschreibung', zeichen: 'Zeichensetzung', stil: 'Stil' };

export default function Writing() {
  const p = useProgress();
  const [lvl, setLvl] = useState<Level | 'all'>(useLevel());
  const [task, setTask] = useState<WritingTask | null>(null);
  if (task) return <Editor key={task.id} task={task} onBack={() => setTask(null)} />;
  return (
    <>
      <h1>{tr('Schreiben')}</h1>
      <p className="lead">{tr('Aufgaben im Prüfungsformat oder frei – mit Textprüfer für Akzente, Zeichensetzung und Stil.')} {strictAccentsFor(p) ? 'Ab B1 zählt jede Tilde.' : ''}</p>
      <button className="card row-item" onClick={() => setTask(FREE)}><span className="badge alt">{tr('frei')}</span><div><b>{tr('✍️ Freies Schreiben')}</b><div className="muted">{tr('Eigener Text, Hausaufgabe, Tagebuch – Entwurf wird automatisch gespeichert')}</div></div><span>›</span></button>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <div className="list">{WRITING_TASKS.filter((t) => lvl === 'all' || t.level === lvl).map((t) => (
        <button key={t.id} className="card row-item" onClick={() => setTask(t)}>
          <span className="badge">{t.level}</span><div><b>{tr(t.title)}</b><div className="muted">{t.type} · {t.minWords}–{t.maxWords} {tr('Wörter')}{localStorage.getItem(draftKey(t.id)) ? ` · ${tr('Entwurf vorhanden')}` : ''}</div></div><span>›</span></button>
      ))}</div>
      {p.writing.length > 0 && (<><h2>{tr('Meine Texte')}</h2><div className="list">{p.writing.map((e) => (
        <details key={e.id} className="card"><summary>{e.taskId === 'libre' ? tr('Freier Text') : e.taskId.startsWith('exam-') ? `${tr('Probeprüfung')} ${e.taskId.slice(5, 7)}, Tarea ${e.taskId.slice(-1)}` : WRITING_TASKS.find((t) => t.id === e.taskId)?.title ?? e.taskId} · {e.words} {tr('Wörter ·')} {new Date(e.at).toLocaleDateString(locale())}</summary>
          <p style={{ whiteSpace: 'pre-wrap' }}>{e.text}</p><button className="chip" onClick={() => actions.deleteWriting(e.id)}>{tr('Löschen')}</button></details>
      ))}</div></>)}
    </>
  );
}

function Editor({ task, onBack }: { task: WritingTask; onBack: () => void }) {
  const level = useLevel();
  const [text, setText] = useState(() => localStorage.getItem(draftKey(task.id)) ?? '');
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);
  const [issues, setIssues] = useState<Issue[] | null>(null);
  const [exam, setExam] = useState<number | null>(null); // Restsekunden
  const examMin = Math.max(10, Math.round(task.maxWords / 6 / 5) * 5);

  useEffect(() => { const t = setTimeout(() => (text ? localStorage.setItem(draftKey(task.id), text) : localStorage.removeItem(draftKey(task.id))), 400); return () => clearTimeout(t); }, [text, task.id]);
  useEffect(() => { if (exam === null || exam <= 0) return; const t = setTimeout(() => setExam(exam - 1), 1000); return () => clearTimeout(t); }, [exam]);

  const w = countWords(text);
  const ok = w >= task.minWords && w <= task.maxWords;
  const stats = useMemo(() => textStats(text, task.id === 'libre' ? level : task.level), [text, task, level]);
  const edit = (t: string) => { setText(t); setSaved(false); if (issues) setIssues(null); };
  const run = () => setIssues(checkText(text));
  const fixOne = (is: Issue) => { const t = applyFix(text, is); setText(t); setSaved(false); setIssues(checkText(t)); };
  const fixAll = () => { let t = text; [...(issues ?? [])].filter((i) => i.sure && i.fix !== undefined).sort((a, b) => b.start - a.start).forEach((i) => { t = applyFix(t, i); }); setText(t); setIssues(checkText(t)); };
  const sure = issues?.filter((i) => i.sure).length ?? 0;

  return (
    <>
      <p><button className="chip" onClick={onBack}>{tr('← Aufgaben')}</button></p>
      <h1>{tr(task.title)} {task.id !== 'libre' && <><span className="badge">{task.level}</span> <span className="badge alt">{task.type}</span></>}</h1>
      <div className="card"><p className="lead">{tr(task.prompt)}</p>
        {task.usefulPhrases && <p className="muted">{tr('Nützlich:')} {task.usefulPhrases.join(' · ')}</p>}
        {task.id !== 'libre' && <div className="row">{exam === null
          ? <button className="chip" onClick={() => setExam(examMin * 60)}>{tr('⏱ Prüfungsmodus (')}{examMin} Min.)</button>
          : <span className={`hud-pill ${exam < 120 ? 'warn' : ''}`}>{exam > 0 ? `⏱ ${Math.floor(exam / 60)}:${String(exam % 60).padStart(2, '0')}` : '⏰ Zeit ist um!'}</span>}
          {exam !== null && <button className="chip" onClick={() => setExam(null)}>{tr('Timer aus')}</button>}</div>}</div>
      <textarea className="input editor" rows={12} value={text} spellCheck={false} lang="es" readOnly={exam === 0} onChange={(e) => edit(e.target.value)} placeholder={tr('Escribe aquí… (wird automatisch als Entwurf gespeichert)')} />
      <div className="char-bar">{'áéíóúñü¿¡'.split('').map((c) => <button key={c} className="chip" onMouseDown={(e) => e.preventDefault()} onClick={() => { const ta = document.querySelector<HTMLTextAreaElement>('textarea.editor'); if (!ta) return; const s = ta.selectionStart, e2 = ta.selectionEnd; edit(text.slice(0, s) + c + text.slice(e2)); requestAnimationFrame(() => { ta.focus(); ta.selectionStart = ta.selectionEnd = s + 1; }); }}>{c}</button>)}</div>
      <p className={ok ? 'ok-text' : 'muted'}>{w} {tr('Wörter')}{task.id !== 'libre' && ` (Ziel ${task.minWords}–${task.maxWords})`} · {stats.sentences} {tr('Sätze · Ø')} {stats.avgLen} {tr('Wörter/Satz · Wortvielfalt')} {stats.variety} %</p>

      <div className="row"><button className="btn primary" disabled={w < 1} onClick={run}>{tr('🔍 Text prüfen')}</button>
        {issues && sure > 0 && <button className="btn" onClick={fixAll}>{tr('Alle')} {sure} {tr('sicheren Korrekturen übernehmen')}</button>}</div>
      {issues && (
        <div className="card">
          {issues.length === 0 ? <p className="ok-text">{tr('✓ Keine Fehler gefunden. Der Prüfer erkennt Akzente, Zeichensetzung und typische Fehler – Grammatik und Inhalt prüfe bitte mit der Checkliste oder im Kurs.')}</p> : <>
            <p className="tc-preview">{markup(text, issues)}</p>
            <ul className="tc-list">{issues.map((is, k) => (
              <li key={k} className={is.sure ? '' : 'hint'}><span className="tag">{KIND[is.kind]}{is.sure ? '' : ' · Hinweis'}</span> <s>{is.found}</s>{is.fix !== undefined && <> → <b>{is.fix || '(löschen)'}</b></>}<br /><small className="muted">{is.why}</small>
                {is.fix !== undefined && <button className="chip" onClick={() => fixOne(is)}>{tr('übernehmen')}</button>}</li>
            ))}</ul></>}
        </div>
      )}

      <details className="card"><summary><b>{tr('Stil & Konnektoren')}</b> · {stats.connectors.length} {tr('verwendet')}</summary>
        <p>{tr('Verwendet:')} {stats.connectors.length ? stats.connectors.map((c) => <span key={c} className="chip on">{c}</span>) : <span className="muted">{tr('noch keine')}</span>}</p>
        {stats.suggest.length > 0 && <p>{tr('Probier mal:')} {stats.suggest.map((c) => <span key={c} className="chip">{c}</span>)}</p>}
        {stats.avgLen > 25 && <p className="muted">{tr('💡 Deine Sätze sind sehr lang – teile manche mit einem Punkt.')}</p>}
        {stats.words > 40 && stats.variety < 55 && <p className="muted">{tr('💡 Viele Wiederholungen – nutze Synonyme oder Pronomen.')}</p>}
      </details>
      <div className="card"><h3>{tr('Selbstcheck')}</h3>
        {task.checklist.map((c, i) => <label key={i} className="check"><input type="checkbox" checked={!!checked[i]} onChange={(e) => setChecked({ ...checked, [i]: e.target.checked })} /> {c}</label>)}</div>
      <div className="row">
        <button className="btn primary" disabled={w < 5 || saved} onClick={() => { actions.saveWriting({ taskId: task.id, text, words: w }); actions.addXp(Math.min(40, 5 + Math.floor(w / 10)), 'writing'); localStorage.removeItem(draftKey(task.id)); setSaved(true); }}>{saved ? 'Gespeichert ✓' : 'Fertig & speichern'}</button>
        <button className="btn" onClick={() => navigator.clipboard?.writeText(text)}>{tr('Kopieren')}</button>
        {text && <button className="btn" onClick={() => { if (confirm('Text löschen?')) edit(''); }}>{tr('Leeren')}</button>}
      </div>
      <p className="muted small">{tr('Alles läuft offline auf deinem Gerät – dein Text verlässt es nicht.')}</p>
    </>
  );
}

export function markup(text: string, issues: Issue[]) {
  const parts: (string | JSX.Element)[] = [];
  let pos = 0;
  issues.filter((i) => i.start >= 0).forEach((is, k) => {
    if (is.start < pos) return;
    parts.push(text.slice(pos, is.start));
    parts.push(<mark key={k} className={is.sure ? '' : 'hint'} title={is.why}>{text.slice(is.start, is.end)}</mark>);
    pos = is.end;
  });
  parts.push(text.slice(pos));
  return parts;
}
