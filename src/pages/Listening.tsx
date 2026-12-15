import { useMemo, useState } from 'react';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { shuffle } from '../lib/normalize';
import { actions, useProgress } from '../store';
import type { Exercise, Level } from '../types';

export function buildListening(level: Level | 'all'): Exercise[] {
  const fromLessons = LESSONS.filter((l) => level === 'all' || l.level === level).flatMap((l) => l.exercises.filter((e) => e.type === 'listen'));
  const fromVocab: Exercise[] = VOCAB.filter((v) => v.example && (level === 'all' || v.level === level))
    .map((v) => ({ id: `dict-${v.id}`, type: 'listen', mode: 'dictation', speak: v.example!, answers: [v.example!] }));
  return [...fromLessons, ...fromVocab];
}

export default function Listening() {
  const p = useProgress();
  const [lvl, setLvl] = useState<Level | 'all'>(p.placement?.level ?? 'all');
  const [run, setRun] = useState<number | null>(null);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const pool = useMemo(() => buildListening(lvl), [lvl]);
  const set = useMemo(() => shuffle(pool).slice(0, 8), [pool, run]);

  if (run !== null && !res) return <ExercisePlayer key={run} exercises={set} onFinish={({ correct, total }) => { const xp = Math.round(correct * 5) + 3; actions.addXp(xp, 'listening'); setRes({ correct, total, xp }); }} />;
  if (res) return <Result {...res} backTo="/hoeren" backLabel="Zurück" onRetry={() => { setRes(null); setRun((run ?? 0) + 1); }} />;
  return (
    <>
      <h1>Hören</h1>
      <p className="lead">Diktate und Hörverstehen. Aktuell mit Browser-Sprachausgabe; echte Audioaufnahmen (Muttersprachler, Dialekte) lassen sich pro Übung über <code>audio</code> einbinden.</p>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <div className="card"><p>{pool.length} Übungen verfügbar.</p>
        <button className="btn primary" disabled={!pool.length} onClick={() => setRun(0)}>Training starten</button></div>
    </>
  );
}
