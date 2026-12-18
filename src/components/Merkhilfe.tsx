import { useMemo, useState } from 'react';
import { VOCAB } from '../content/vocab';
import { actions, useProgress } from '../store';
import { tr } from '../lib/i18n';
import type { VocabItem } from '../types';

const strip = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^(el|la|los|las|un|una|se) /, '');
/** Wörter mit gleichem Wortstamm (erste ≥ 4 Buchstaben) → Wortfamilie als Gedächtnisanker */
function family(v: VocabItem): VocabItem[] {
  const w = strip(v.es).split(/\s+/)[0]; if (w.length < 4) return [];
  const stem = w.slice(0, Math.max(4, w.length - 3));
  return VOCAB.filter((x) => x.id !== v.id && strip(x.es).split(/\s+/).some((t) => t.startsWith(stem))).slice(0, 3);
}
const TECHS = [
  ['🖼️', 'Bildbrücke', 'Stell dir das Wort als schrägen Comic vor – je verrückter das Bild, desto besser bleibt es hängen.'],
  ['🔊', 'Klangbrücke', 'Klingt es wie ein deutsches oder englisches Wort? Bilde daraus einen Merksatz.'],
  ['🗣️', 'Eigener Satz', 'Sag einen Satz mit dem Wort laut, am besten über dich selbst oder etwas aus deinem Alltag.'],
] as const;

/** Merkhilfe für Problemwörter (≥ 2 Patzer) – oder immer, wenn schon eine eigene Eselsbrücke existiert */
export function Merkhilfe({ v }: { v: VocabItem }) {
  const p = useProgress();
  const lapses = p.cards[v.id]?.lapses ?? 0;
  const note = p.notes?.[v.id]?.t ?? '';
  const [edit, setEdit] = useState(false);
  const [val, setVal] = useState(note);
  const fam = useMemo(() => family(v), [v]);
  const tech = TECHS[(lapses + v.es.length) % TECHS.length];
  if (lapses < 2 && !note) return null;
  return (
    <div className="merk" onClick={(e) => e.stopPropagation()}>
      <b>🧠 {tr('Merkhilfe')}</b>
      {note && !edit && <p className="merk-note">„{note}“ <button type="button" className="linkish" onClick={() => setEdit(true)}>✎</button></p>}
      {lapses >= 2 && <>
        <p className="muted">{tech[0]} {tr(tech[1])}: {tr(tech[2])}</p>
        {v.pos === 'n' && v.gender && <p className="muted">⚥ {v.gender === 'm' ? 'el' : 'la'} {v.es.replace(/^(el|la) /, '')} – {tr('Artikel gleich mitlernen!')}</p>}
        {fam.length > 0 && <p className="muted">🌳 {tr('Wortfamilie')}: {fam.map((f) => `${f.es} (${f.de})`).join(' · ')}</p>}
      </>}
      {(edit || (!note && lapses >= 2)) && (edit
        ? <div className="inrow"><input className="input" value={val} maxLength={140} placeholder={tr('Deine Eselsbrücke …')} onChange={(e) => setVal(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { actions.setNote(v.id, val); setEdit(false); } }} />
          <button type="button" className="ok-btn" aria-label={tr('Speichern')} onClick={() => { actions.setNote(v.id, val); setEdit(false); }}>✓</button></div>
        : null)}
      {!edit && !note && lapses >= 2 && <button type="button" className="btn ghost" onClick={() => setEdit(true)}>✍️ {tr('Eigene Eselsbrücke schreiben')}</button>}
    </div>
  );
}
