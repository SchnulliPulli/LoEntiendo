import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LevelTabs } from '../components/LevelTabs';
import { COURSE } from '../content/course';
import { grammarById } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { LEVEL_INFO, type Level } from '../types';
import { useLevel, useProgress } from '../store';

export default function Path() {
  const p = useProgress();
  const mine = useLevel();
  const [lvl, setLvl] = useState<Level>(mine);
  const units = COURSE[lvl] ?? [];
  const list = LESSONS.filter((l) => l.level === lvl).sort((a, b) => a.unit - b.unit);
  const firstOpen = units.find((u) => list.some((l) => l.unit === u.n && !p.lessons[l.id]))?.n ?? units[0]?.n;
  const [open, setOpen] = useState<number | null>(lvl === mine && p.settings.courseUnit ? p.settings.courseUnit : firstOpen ?? null);
  return (
    <>
      <div className="page-head"><h1>Kurs</h1><span className="muted small">{lvl} · {LEVEL_INFO[lvl].name}</span></div>
      <LevelTabs value={lvl} onChange={(l) => { if (l !== 'all') { setLvl(l); setOpen(null); } }} />
      <div className="units">
        {units.map((u) => {
          const words = VOCAB.filter((v) => v.level === lvl && v.units?.includes(u.n));
          const learned = words.filter((v) => p.cards[v.id]).length;
          const ls = list.filter((l) => l.unit === u.n);
          const gs = u.grammarIds.map(grammarById).filter((g) => !!g);
          const doneN = ls.filter((l) => p.lessons[l.id]).length + gs.filter((g) => p.grammar[g.id]).length;
          const total = ls.length + gs.length;
          const isOpen = open === u.n;
          const current = lvl === mine && p.settings.courseUnit === u.n;
          return (
            <section key={u.n} className={`unit-acc ${isOpen ? 'open' : ''} ${current ? 'current' : ''}`}>
              <button className="ua-head" onClick={() => setOpen(isOpen ? null : u.n)} aria-expanded={isOpen}>
                <span className={`num ${total && doneN === total ? 'done' : ''}`}>{total && doneN === total ? '✓' : u.n}</span>
                <span className="ua-title"><b>{u.title}</b><small>{doneN}/{total} erledigt · {learned}/{words.length} Wörter{current ? ' · aktuell' : ''}</small></span>
                <span className="acc-i">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && (
                <div className="ua-body">
                  {ls.map((l) => (
                    <Link key={l.id} to={`/lektion/${l.id}`} className="ua-row">
                      <span className="ua-ico">{p.lessons[l.id] ? '✅' : '🗺️'}</span>
                      <span><b>Lektion: {l.title}</b><small>{l.objective}</small></span>
                      <span className="g-score">{p.lessons[l.id] ? `${Math.round(p.lessons[l.id].best * 100)}%` : '›'}</span>
                    </Link>
                  ))}
                  {gs.map((g) => (
                    <Link key={g.id} to={`/grammatik/${g.id}`} className="ua-row">
                      <span className="ua-ico">{p.grammar[g.id] ? '✅' : '📖'}</span>
                      <span><b>{g.title}</b><small>{g.summary}</small></span>
                      <span className={`g-score ${p.grammar[g.id] ? 'done' : ''}`}>{p.grammar[g.id] ? `${Math.round(p.grammar[g.id].best * 100)}%` : '›'}</span>
                    </Link>
                  ))}
                  {words.length > 0 && (
                    <div className="ua-row static">
                      <span className="ua-ico">🧠</span>
                      <span><b>Wortschatz</b><small>{u.topics.join(' · ')}</small><span className="meter"><span style={{ width: `${(learned / words.length) * 100}%` }} /></span></span>
                      <span className="row tight"><Link className="chip" to={`/wortschatz?level=${lvl}&unit=${u.n}`}>Liste</Link><Link className="chip" to={`/wortschatz?level=${lvl}&unit=${u.n}&quiz=1`}>Quiz</Link></span>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
        {units.length === 0 && list.map((l) => <Link key={l.id} to={`/lektion/${l.id}`} className="card row-item slim"><span>🗺️</span><div><b>{l.title}</b><div className="muted small">{l.objective}</div></div></Link>)}
      </div>
    </>
  );
}
