import { useState } from 'react';
import { LevelTabs } from '../components/LevelTabs';
import { WRITING_TASKS } from '../content/writing';
import { countWords } from '../lib/normalize';
import { actions, useLevel, useProgress } from '../store';
import type { Level, WritingTask } from '../types';

export default function Writing() {
  const p = useProgress();
  const [lvl, setLvl] = useState<Level | 'all'>(useLevel());
  const [task, setTask] = useState<WritingTask | null>(null);
  const [text, setText] = useState('');
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [saved, setSaved] = useState(false);

  if (task) {
    const w = countWords(text);
    const ok = w >= task.minWords && w <= task.maxWords;
    return (
      <>
        <p><button className="chip" onClick={() => { setTask(null); setText(''); setChecked({}); setSaved(false); }}>← Aufgaben</button></p>
        <h1>{task.title} <span className="badge">{task.level}</span> <span className="badge alt">{task.type}</span></h1>
        <div className="card"><p className="lead">{task.prompt}</p>
          {task.usefulPhrases && <p className="muted">Nützlich: {task.usefulPhrases.join(' · ')}</p>}</div>
        <textarea className="input editor" rows={12} value={text} spellCheck={false} lang="es" onChange={(e) => { setText(e.target.value); setSaved(false); }} placeholder="Escribe aquí…" />
        <p className={ok ? 'ok-text' : 'muted'}>{w} Wörter (Ziel {task.minWords}–{task.maxWords})</p>
        <div className="card"><h3>Selbstcheck</h3>
          {task.checklist.map((c, i) => <label key={i} className="check"><input type="checkbox" checked={!!checked[i]} onChange={(e) => setChecked({ ...checked, [i]: e.target.checked })} /> {c}</label>)}</div>
        <div className="row">
          <button className="btn primary" disabled={w < 5 || saved} onClick={() => { actions.saveWriting({ taskId: task.id, text, words: w }); actions.addXp(Math.min(40, 5 + Math.floor(w / 10)), 'writing'); setSaved(true); }}>{saved ? 'Gespeichert ✓' : 'Speichern'}</button>
          <button className="btn" onClick={() => navigator.clipboard?.writeText(text)}>Kopieren</button>
        </div>
        <p className="muted">💡 Eine automatische Korrektur (KI-Feedback, Fehlerkategorien) ist als nächster Ausbauschritt geplant – siehe docs/ROADMAP.md.</p>
      </>
    );
  }
  return (
    <>
      <h1>Schreiben</h1>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <div className="list">{WRITING_TASKS.filter((t) => lvl === 'all' || t.level === lvl).map((t) => (
        <button key={t.id} className="card row-item" onClick={() => { setTask(t); setText(''); }}>
          <span className="badge">{t.level}</span><div><b>{t.title}</b><div className="muted">{t.type} · {t.minWords}–{t.maxWords} Wörter</div></div><span>›</span></button>
      ))}</div>
      {p.writing.length > 0 && (<><h2>Meine Texte</h2><div className="list">{p.writing.map((e) => (
        <details key={e.id} className="card"><summary>{WRITING_TASKS.find((t) => t.id === e.taskId)?.title ?? e.taskId} · {e.words} Wörter · {new Date(e.at).toLocaleDateString('de-DE')}</summary>
          <p style={{ whiteSpace: 'pre-wrap' }}>{e.text}</p><button className="chip" onClick={() => actions.deleteWriting(e.id)}>Löschen</button></details>
      ))}</div></>)}
    </>
  );
}
