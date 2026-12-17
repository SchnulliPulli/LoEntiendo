import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Conjugator } from '../components/Conjugator';
import { GrammarBody } from '../components/GrammarBody';
import { CURRICULUM } from '../content/curriculum';
import { grammarById } from '../content/grammar';
import { SHEETS } from '../content/reference';
import { lookup } from '../lib/lookup';
import { LEVELS, type CurriculumEntry, type Level } from '../types';
import { tr } from '../lib/i18n';

const AREAS: CurriculumEntry['area'][] = ['Verben', 'Modus', 'Pronomen', 'Nomen & Artikel', 'Satzbau', 'Register & Stil', 'Sonstiges'];
type Tab = 'spick' | 'konj' | 'themen';

export default function Reference() {
  const [sp, setSp] = useSearchParams();
  const tab = (sp.get('tab') as Tab) ?? 'spick';
  const verb = sp.get('verb') ?? 'tener';
  const [q, setQ] = useState(sp.get('q') ?? '');
  const [lvl, setLvl] = useState<Level | 'all'>('all');
  const [open, setOpen] = useState<string | null>(sp.get('open'));
  // Ankommen über Hinweise/Links: URL-Parameter übernehmen (auch wenn die Seite schon offen ist) und zum Eintrag springen
  const qs = sp.toString();
  useEffect(() => {
    const o = sp.get('open');
    setQ(sp.get('q') ?? '');
    setOpen(o);
    if (o) {
      const id = window.setTimeout(() => document.getElementById(o)?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 120);
      return () => window.clearTimeout(id);
    }
  }, [qs]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (t: Tab, extra: Record<string, string> = {}) => setSp({ tab: t, ...extra });
  const hits = lookup(q);
  const toggle = (id: string) => setOpen(open === id ? null : id);
  return (
    <>
      <h1>{tr('Nachschlagen')}</h1>
      <input className="input search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr('🔍 Suche: z. B. subjuntivo, por para, Akzent, tener …')} />
      {q ? (
        <div className="list compact-list">
          {hits.length === 0 && <p className="muted">{tr('Keine Treffer für „')}{q}“.</p>}
          {hits.map((h) => (
            <button key={h.kind + h.id} className="card row-item slim" onClick={() => { setQ(''); if (h.kind === 'verb') go('konj', { verb: h.id }); else { go(h.kind === 'sheet' ? 'spick' : 'themen', { open: h.id }); setLvl('all'); } }}>
              <span>{h.kind === 'verb' ? '🔁' : h.kind === 'sheet' ? '📋' : '📖'}</span>
              <div><b>{h.title}</b><div className="muted small one-line">{h.sub}</div></div>
              {h.level && <span className="badge alt">{h.level}</span>}
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="tabs">
            <button className={tab === 'spick' ? 'on' : ''} onClick={() => go('spick')}>{tr('📋 Spickzettel')}</button>
            <button className={tab === 'konj' ? 'on' : ''} onClick={() => go('konj')}>{tr('🔁 Konjugator')}</button>
            <button className={tab === 'themen' ? 'on' : ''} onClick={() => go('themen')}>{tr('📖 Alle Themen A1–C2')}</button>
          </div>
          {tab === 'konj' && <Conjugator key={verb} initial={verb} />}
          {tab === 'spick' && AREAS.map((a) => {
            const items = SHEETS.filter((s) => s.area === a);
            return items.length > 0 && (
              <section key={a} className="acc-group">
                <p className="eyebrow">{a}</p>
                {items.map((s) => (
                  <div key={s.id} id={s.id} className={`acc ${open === s.id ? 'open' : ''}`}>
                    <button className="acc-h" onClick={() => toggle(s.id)}><b>{s.heading}</b><span className="badge alt">ab {s.level}</span><span className="acc-i">{open === s.id ? '−' : '+'}</span></button>
                    {open === s.id && <div className="acc-b"><GrammarBody sections={[{ ...s, heading: '' }]} compact /></div>}
                  </div>
                ))}
              </section>
            );
          })}
          {tab === 'themen' && (
            <>
              <div className="tabs small-tabs"><button className={lvl === 'all' ? 'on' : ''} onClick={() => setLvl('all')}>{tr('Alle')}</button>{LEVELS.map((l) => <button key={l} className={lvl === l ? 'on' : ''} onClick={() => setLvl(l)}>{l}</button>)}</div>
              {AREAS.map((a) => {
                const items = CURRICULUM.filter((c) => c.area === a && (lvl === 'all' || c.level === lvl) && grammarById(c.id));
                return items.length > 0 && (
                  <section key={a} className="acc-group">
                    <p className="eyebrow">{a}</p>
                    {items.map((c) => {
                      const g = grammarById(c.id)!;
                      return (
                        <div key={c.id} className={`acc ${open === c.id ? 'open' : ''}`}>
                          <button className="acc-h" onClick={() => toggle(c.id)}><b>{g.title}</b><span className="badge alt">{g.level}</span><span className="acc-i">{open === c.id ? '−' : '+'}</span></button>
                          {open === c.id && <div className="acc-b"><p className="lead small">{g.summary}</p><GrammarBody sections={g.sections} compact /><Link className="btn primary" to={`/grammatik/${g.id}`}>{tr('Üben (')}{g.exercises.length})</Link></div>}
                        </div>
                      );
                    })}
                  </section>
                );
              })}
            </>
          )}
        </>
      )}
    </>
  );
}
