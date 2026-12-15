import { useEffect, useMemo, useRef, useState } from 'react';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { shuffle } from '../lib/normalize';
import { sttSupported } from '../lib/speech';
import { actions, useProgress } from '../store';
import type { Exercise, Level } from '../types';

const MONOLOGS: Record<Level, string[]> = {
  A1: ['Stell dich vor: Name, Herkunft, Beruf.', 'Beschreibe deine Familie.'],
  A2: ['Erzähle, was du gestern gemacht hast.', 'Beschreibe deine Wohnung.'],
  B1: ['Erzähle von einer Reise und gib eine Empfehlung.', 'Sprich über deine Zukunftspläne.'],
  B2: ['Diskutiere Vor- und Nachteile von Homeoffice.', 'Nimm Stellung zu: „Soziale Medien schaden Jugendlichen.“'],
  C1: ['Analysiere die Rolle der Sprache für nationale Identität.', 'Halte ein Kurzreferat zu einem Thema deiner Wahl (3 Min.).'],
  C2: ['Verteidige eine unpopuläre These mit rhetorischen Mitteln.', 'Fasse ein komplexes Thema für ein Fachpublikum zusammen und beantworte fiktive Einwände.'],
};

export default function Speaking() {
  const p = useProgress();
  const [lvl, setLvl] = useState<Level>(p.placement?.level ?? 'A1');
  const [tab, setTab] = useState<'shadow' | 'mono'>('shadow');
  const [run, setRun] = useState<number | null>(null);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const pool = useMemo<Exercise[]>(() => {
    const a = LESSONS.filter((l) => l.level === lvl).flatMap((l) => l.exercises.filter((e) => e.type === 'speak'));
    const b: Exercise[] = VOCAB.filter((v) => v.level === lvl && v.example).map((v) => ({ id: `sp-${v.id}`, type: 'speak', prompt: 'Sprich den Satz nach (Shadowing).', target: v.example! }));
    return [...a, ...b];
  }, [lvl]);
  const set = useMemo(() => shuffle(pool).slice(0, 6), [pool, run]);

  if (run !== null && !res) return <ExercisePlayer key={run} exercises={set} onFinish={({ correct, total }) => { const xp = Math.round(correct * 6) + 3; actions.addXp(xp, 'speaking'); setRes({ correct, total, xp }); }} />;
  if (res) return <Result {...res} backTo="/sprechen" backLabel="Zurück" onRetry={() => { setRes(null); setRun((run ?? 0) + 1); }} />;
  return (
    <>
      <h1>Sprechen</h1>
      {!sttSupported() && <div className="card warn">Dein Browser unterstützt keine Spracherkennung (Chrome/Edge/Safari verwenden). Die Übungen laufen dann mit Selbstbewertung.</div>}
      <LevelTabs value={lvl} onChange={(l) => l !== 'all' && setLvl(l)} />
      <div className="tabs"><button className={tab === 'shadow' ? 'on' : ''} onClick={() => setTab('shadow')}>Shadowing</button><button className={tab === 'mono' ? 'on' : ''} onClick={() => setTab('mono')}>Monolog (Aufnahme)</button></div>
      {tab === 'shadow' ? (
        <div className="card"><p>Höre den Satz, sprich ihn nach – die Erkennung gibt dir Wort-für-Wort-Feedback. ({pool.length} Sätze)</p>
          <button className="btn primary" disabled={!pool.length} onClick={() => setRun(0)}>Start</button></div>
      ) : <Monolog level={lvl} />}
    </>
  );
}

function Monolog({ level }: { level: Level }) {
  const prompts = MONOLOGS[level];
  const [pi, setPi] = useState(0);
  const [rec, setRec] = useState(false);
  const [secs, setSecs] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const mr = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  useEffect(() => { if (!rec) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [rec]);
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(stream); chunks.current = [];
      m.ondataavailable = (e) => chunks.current.push(e.data);
      m.onstop = () => { stream.getTracks().forEach((t) => t.stop()); setUrl(URL.createObjectURL(new Blob(chunks.current, { type: m.mimeType }))); };
      m.start(); mr.current = m; setSecs(0); setUrl(null); setRec(true);
    } catch { alert('Mikrofon nicht verfügbar.'); }
  };
  const stop = () => { mr.current?.stop(); setRec(false); actions.addXp(Math.min(20, Math.max(2, Math.round(secs / 6))), 'speaking'); };
  return (
    <div className="card">
      <p className="lead">{prompts[pi % prompts.length]}</p>
      <button className="chip" onClick={() => setPi(pi + 1)}>Anderes Thema</button>
      <p className="big">{String(Math.floor(secs / 60)).padStart(2, '0')}:{String(secs % 60).padStart(2, '0')}</p>
      <button className={`btn primary ${rec ? 'rec' : ''}`} onClick={rec ? stop : start}>{rec ? '⏹ Stopp' : '⏺ Aufnahme starten'}</button>
      {url && <><p className="muted">Höre dich selbst ab und vergleiche mit der Checkliste: Flüssigkeit · Aussprache · Grammatik · Wortschatz.</p><audio controls src={url} /></>}
    </div>
  );
}
