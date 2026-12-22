import { Md } from '../lib/markdown';
import type { GrammarSection } from '../types';
import { SpeakButton } from './SpeakButton';
import { TapText } from './TapText';

/** Darstellung von Grammatik-Abschnitten – auch kompakt für Nachschlagen und Übungs-Panel */
export function GrammarBody({ sections, compact }: { sections: GrammarSection[]; compact?: boolean }) {
  return (
    <div className={compact ? 'gbody compact' : 'gbody'}>
      {sections.map((s, i) => (
        <section key={i} className={compact ? 'gsec' : 'card gsec'}>
          {s.heading && <h3>{s.heading}</h3>}
          <Md text={s.body} />
          {s.table && (
            <div className="tablewrap"><table><thead><tr>{s.table.head.map((h, k) => <th key={k}>{h}</th>)}</tr></thead>
              <tbody>{s.table.rows.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}><Md text={c} /></td>)}</tr>)}</tbody></table></div>
          )}
          {s.examples?.map((e, k) => <p key={k} className="example"><SpeakButton text={e.es} /> <b><TapText text={e.es} /></b><br /><span className="muted">{e.de}</span></p>)}
        </section>
      ))}
    </div>
  );
}
