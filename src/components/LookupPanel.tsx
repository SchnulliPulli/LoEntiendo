import { useState } from 'react';
import { Link } from 'react-router-dom';
import { grammarById } from '../content/grammar';
import { SHEETS } from '../content/reference';
import { lookup, type Hit } from '../lib/lookup';
import { VerbTables } from './Conjugator';
import { GrammarBody } from './GrammarBody';
import { useT } from '../store';

type Sel = { kind: Hit['kind']; id: string };

/** Inhalt des Grammatik-Panels in Übungen: aktuelle Themen + Suche in der ganzen Nachschlage-Grammatik */
export function LookupPanel({ grammarIds = [], onClose }: { grammarIds?: string[]; onClose: () => void }) {
  const topics = grammarIds.map(grammarById).filter((g) => !!g);
  const t = useT();
  const [sel, setSel] = useState<Sel | null>(topics[0] ? { kind: 'topic', id: topics[0].id } : null);
  const [q, setQ] = useState('');
  const hits = lookup(q, 12);
  const g = sel?.kind === 'topic' ? grammarById(sel.id) : null;
  const sh = sel?.kind === 'sheet' ? SHEETS.find((s) => s.id === sel.id) : null;
  return (
    <div className="lookup">
      <div className="lk-head">
        <b>📖 {t('Grammatik')}</b>
        <button className="icon-btn" onClick={onClose} aria-label={t('Schließen')}>✕</button>
      </div>
      <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Nachschlagen: z. B. subjuntivo, por para, tener …')} />
      {q ? (
        <div className="lk-hits">
          {hits.length === 0 && <p className="muted">{t('Nichts gefunden.')}</p>}
          {hits.map((h) => <button key={h.kind + h.id} className="lk-hit" onClick={() => { setSel({ kind: h.kind, id: h.id }); setQ(''); }}><span>{h.kind === 'verb' ? '🔁' : h.kind === 'sheet' ? '📋' : '📖'}</span><span><b>{h.title}</b><small>{h.sub}</small></span>{h.level && <span className="badge alt">{h.level}</span>}</button>)}
        </div>
      ) : (
        <>
          {topics.length > 1 && <div className="tabs small-tabs">{topics.map((x) => <button key={x.id} className={sel?.id === x.id ? 'on' : ''} onClick={() => setSel({ kind: 'topic', id: x.id })}>{x.title}</button>)}</div>}
          {g && <><h2 className="lk-title">{g.title} <span className="badge">{g.level}</span></h2><p className="lead small">{g.summary}</p><GrammarBody sections={g.sections} compact /><Link to={`/grammatik/${g.id}`} onClick={onClose}>{t('Ganzes Thema öffnen →')}</Link></>}
          {sh && <><h2 className="lk-title">{sh.heading} <span className="badge">{sh.level}</span></h2><GrammarBody sections={[{ ...sh, heading: '' }]} compact /></>}
          {sel?.kind === 'verb' && <VerbTables inf={sel.id} compact />}
          {!sel && <p className="muted">{t('Zu dieser Übung gibt es kein festes Grammatikthema – suche oben nach einem Stichwort.')}</p>}
        </>
      )}
    </div>
  );
}
