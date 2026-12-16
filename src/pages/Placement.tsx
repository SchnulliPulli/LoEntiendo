import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { PLACEMENT } from '../content/placement';
import { LEVELS, LEVEL_INFO, type Exercise, type Level } from '../types';
import { actions } from '../store';
import { tr } from '../lib/i18n';

export function estimateLevel(correctByLevel: Record<string, number>, totalByLevel: Record<string, number>): Level {
  let best: Level = 'A1';
  for (const l of LEVELS) {
    const t = totalByLevel[l] ?? 0;
    if (!t) break;
    if ((correctByLevel[l] ?? 0) / t >= 0.5) best = l; else break;
  }
  return best;
}

export default function Placement() {
  const [level, setLevel] = useState<Level | null>(null);
  const byId = new Map(PLACEMENT.map((q) => [q.id, q]));
  const exs: Exercise[] = PLACEMENT.map((q) => ({ id: q.id, type: 'choice', prompt: q.prompt, options: q.options, answer: q.answer }));
  const tally = { c: {} as Record<string, number>, t: {} as Record<string, number> };
  PLACEMENT.forEach((q) => { tally.t[q.level] = (tally.t[q.level] ?? 0) + 1; });
  const [correct, setCorrect] = useState<Record<string, number>>({});

  if (level) return (
    <div className="card center">
      <h1>{tr('Dein Niveau:')} {level}</h1><p className="lead">{LEVEL_INFO[level].name} – {LEVEL_INFO[level].desc}</p>
      <p className="muted">{tr('Das Ergebnis ist nur ein Vorschlag. Dein Kurs-Niveau bestimmst du selbst.')}</p>
      <div className="row center">
        <Link className="btn primary" to="/lernpfad" onClick={() => actions.setPlacement(level, true)}>{tr('Als mein Kurs-Level übernehmen')}</Link>
        <Link className="btn" to="/" onClick={() => actions.setPlacement(level, false)}>{tr('Nur merken')}</Link>
      </div>
    </div>
  );
  return (
    <>
      <h1>{tr('Einstufungstest')}</h1>
      <p className="muted">{tr('Fragen werden schwerer. Rate nicht – „Ich weiß es nicht“ gibt es nicht, aber das Ergebnis ist nur ein Startpunkt.')}</p>
      <ExercisePlayer noHelp track={false} exercises={exs}
        onAnswer={(ex, r) => { const l = byId.get(ex.id)!.level; if (r === 'correct') setCorrect((c) => { const n = { ...c, [l]: (c[l] ?? 0) + 1 }; return n; }); }}
        onFinish={() => setLevel(estimateLevel(correct, tally.t))} />
    </>
  );
}
