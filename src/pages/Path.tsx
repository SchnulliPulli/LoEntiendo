import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LevelTabs } from '../components/LevelTabs';
import { LESSONS } from '../content/lessons';
import { LEVEL_INFO, type Level } from '../types';
import { useLevel, useProgress } from '../store';

export default function Path() {
  const p = useProgress();
  const mine = useLevel();
  const [lvl, setLvl] = useState<Level>(mine);
  const list = LESSONS.filter((l) => l.level === lvl).sort((a, b) => a.unit - b.unit);
  return (
    <>
      <h1>Lernpfad</h1>
      <LevelTabs value={lvl} onChange={(l) => l !== 'all' && setLvl(l)} />
      <p className="muted">{lvl} – {LEVEL_INFO[lvl].name}: {LEVEL_INFO[lvl].desc}</p>
      {list.length === 0 && <div className="card"><p>Für {lvl} sind noch keine Lektionen hinterlegt.</p></div>}
      <div className="path">
        {list.map((l) => {
          const s = p.lessons[l.id];
          return (
            <Link key={l.id} to={`/lektion/${l.id}`} className={`card node ${s ? 'done' : ''}`}>
              <span className="num">{s ? '✓' : l.unit}</span>
              <div><h3>{l.title}</h3><p className="muted">{l.objective}</p>
                {s && <p className="muted">Bestes Ergebnis: {Math.round(s.best * 100)} %</p>}</div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
