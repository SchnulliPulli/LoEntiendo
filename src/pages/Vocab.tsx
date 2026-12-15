import { useMemo, useState } from 'react';
import { LevelTabs } from '../components/LevelTabs';
import { SpeakButton } from '../components/SpeakButton';
import { VOCAB, vocabById } from '../content/vocab';
import { isDue, previewInterval, type Grade } from '../lib/srs';
import { actions, useLevel, useProgress } from '../store';
import { newCard } from '../lib/srs';
import type { Level } from '../types';

export default function Vocab() {
  const p = useProgress();
  const [lvl, setLvl] = useState<Level | 'all'>(useLevel());
  const [q, setQ] = useState('');
  const [session, setSession] = useState<string[] | null>(null);
  const list = useMemo(() => VOCAB.filter((v) => (lvl === 'all' || v.level === lvl) && (!q || (v.es + v.de).toLowerCase().includes(q.toLowerCase()))), [lvl, q]);
  const dueIds = Object.entries(p.cards).filter(([, c]) => isDue(c)).map(([id]) => id);
  const unseen = list.filter((v) => !p.cards[v.id]);

  if (session) return <Review ids={session} onDone={() => setSession(null)} />;
  return (
    <>
      <h1>Wortschatz</h1>
      <div className="row">
        <button className="btn primary" disabled={!dueIds.length} onClick={() => setSession(dueIds.slice(0, 20))}>Wiederholen ({dueIds.length})</button>
        <button className="btn" disabled={!unseen.length} onClick={() => { const ids = unseen.slice(0, 10).map((v) => v.id); actions.learnCards(ids); setSession(ids); }}>10 neue lernen ({unseen.length})</button>
      </div>
      <LevelTabs all value={lvl} onChange={setLvl} />
      <input className="input" placeholder="Suchen…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="list">
        {list.map((v) => (
          <div key={v.id} className="card row-item">
            <span className="badge">{v.level}</span>
            <div><b>{v.es}</b> <SpeakButton text={v.es} />
              <div className="muted">{p.settings.showDe && v.de}{v.region ? ` · ${v.region}` : ''}{v.register && v.register !== 'neutral' ? ` · ${v.register}` : ''}</div>
              {v.example && <div className="example muted"><i>{v.example}</i></div>}
            </div>
            <span title={p.cards[v.id] ? 'gelernt' : 'neu'}>{p.cards[v.id] ? '✓' : '·'}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function Review({ ids, onDone }: { ids: string[]; onDone: () => void }) {
  const p = useProgress();
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [rev, setRev] = useState(false); // Richtung DE → ES
  const id = ids[i];
  if (!id) { return <div className="card center"><h2>Fertig! 🎉</h2><button className="btn primary" onClick={onDone}>Zurück</button></div>; }
  const v = vocabById(id)!;
  const card = p.cards[id] ?? newCard();
  const grade = (g: Grade) => {
    actions.gradeCard(id, g); actions.addXp(g === 0 ? 1 : 2, 'vocab');
    setFlip(false); setI(i + 1);
  };
  return (
    <>
      <p className="muted">{i + 1}/{ids.length} <button className="chip" onClick={() => setRev(!rev)}>{rev ? 'DE → ES' : 'ES → DE'}</button> <button className="chip" onClick={onDone}>Abbrechen</button></p>
      <div className="card flash" onClick={() => setFlip(true)}>
        <p className="big">{rev ? v.de : v.es}</p>
        {!rev && <SpeakButton text={v.es} />}
        {flip && <><hr /><p className="big">{rev ? v.es : v.de}</p>{rev && <SpeakButton text={v.es} />}{v.example && <p className="muted"><i>{v.example}</i><br />{v.exampleDe}</p>}</>}
        {!flip && <p className="muted">Tippen zum Aufdecken</p>}
      </div>
      {flip && (
        <div className="row grades">
          {([['Nochmal', 0], ['Schwer', 1], ['Gut', 2], ['Leicht', 3]] as [string, Grade][]).map(([l, g]) => (
            <button key={g} className={`btn g${g}`} onClick={() => grade(g)}>{l}<small>{previewInterval(card, g)}</small></button>
          ))}
        </div>
      )}
    </>
  );
}
