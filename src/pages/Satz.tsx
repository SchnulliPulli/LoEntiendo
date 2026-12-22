import { useMemo, useState } from 'react';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { grammarById } from '../content/grammar';
import { POOL_BY_LEVEL } from '../content/pool';
import { satzPool, satzSet, type SatzKind } from '../lib/generate';
import { actions, useLevel, useT } from '../store';
import type { Exercise, Level } from '../types';

/** Satzwerkstatt: Sätze umformen und Fehler finden, in endlosen 10er-Runden */
export default function Satz() {
  const t = useT();
  const mine = useLevel();
  const [lvl, setLvl] = useState<Level>(mine);
  const [kind, setKind] = useState<SatzKind>('both');
  const [topic, setTopic] = useState('');
  const [review, setReview] = useState(false);
  const [set, setSet] = useState<Exercise[] | null>(null);
  const [round, setRound] = useState(0);
  const [tally, setTally] = useState({ correct: 0, total: 0, xp: 0 });
  const topics = useMemo(() => Object.keys(POOL_BY_LEVEL[lvl]).filter((id) => satzPool(lvl, 'both', id).length).map((id) => ({ id, title: grammarById(id)?.title ?? id })), [lvl]);
  const n = useMemo(() => satzPool(lvl, kind, topic, review).length, [lvl, kind, topic, review]);
  const go = () => { setSet(satzSet(lvl, kind, topic, review)); setRound((r) => r + 1); };

  if (set) {
    return (
      <ExercisePlayer key={round} source="Grammatik" exercises={set}
        topLead={<button type="button" className="chip" onClick={() => setSet(null)} aria-label={t('Beenden')} title={t('Beenden')}>←</button>}
        topInfo={<>R{round} · {Math.round(tally.correct)}/{tally.total}</>}
        onFinish={({ correct, total }) => {
          const xp = Math.round(correct * 5) + 3;
          actions.addXp(xp, 'grammar');
          setTally((s) => ({ correct: s.correct + correct, total: s.total + total, xp: s.xp + xp }));
          go();
        }} />
    );
  }
  return (
    <>
      <h1><span className="h1-ico" aria-hidden>🔧</span> {t('Satzwerkstatt')}</h1>
      <p className="muted">{t('Forme Sätze um oder finde das falsche Wort. Vorsicht: Manche Sätze sind fehlerfrei!')}</p>
      {tally.total > 0 && <div className="card"><b>{t('Letzte Sitzung:')}</b> {round} {t('Runden')} · {Math.round(tally.correct)}/{tally.total} ✓ · +{tally.xp} XP</div>}
      <LevelTabs value={lvl} onChange={(l) => { setLvl(l as Level); setTopic(''); }} />
      <div className="tabs">
        {([['both', t('🎲 Gemischt')], ['transform', t('🔧 Umformen')], ['error', t('🔎 Fehler finden')]] as [SatzKind, string][]).map(([k, l]) => <button key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{l}</button>)}
      </div>
      <label className="sw-topic">{t('Thema')}
        <select value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="">{t('Alle Themen')}</option>
          {topics.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
        </select>
      </label>
      {!topic && lvl !== 'A1' && <label className="irr-toggle"><input type="checkbox" checked={review} onChange={(e) => setReview(e.target.checked)} /> {t('Niedrigere Niveaus zur Wiederholung einmischen')}</label>}
      <button className="btn primary wide" disabled={!n} onClick={() => { setTally({ correct: 0, total: 0, xp: 0 }); setRound(0); go(); }}>{t('Los geht’s')} · {t('{n} Aufgaben', { n })}</button>
    </>
  );
}
