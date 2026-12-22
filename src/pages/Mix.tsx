import '../content/vocab/examples';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { mixSet, poolSize, type MixArea } from '../lib/generate';
import { actions, useLevel, useProgress, useT } from '../store';
import type { Exercise, Level } from '../types';


/** Endlos-Training: jede Runde wird neu aus allen Pools gezogen */
export default function Mix() {
  const p = useProgress();
  const t = useT();
  const mine = useLevel();
  const [lvl, setLvl] = useState<Level>(mine);
  const [area, setArea] = useState<MixArea>('mix');
  const [review, setReview] = useState(true);
  const [set, setSet] = useState<Exercise[] | null>(null);
  const [round, setRound] = useState(0);
  const [tally, setTally] = useState({ correct: 0, total: 0, xp: 0 });
  const size = useMemo(() => poolSize(lvl, review), [lvl, review]);
  const open = Object.values(p.mistakes).filter((m) => !m.healed).length;

  const go = () => { setSet(mixSet(lvl, area, 12, review)); setRound((r) => r + 1); };

  if (set) {
    return (
      <>
        <ExercisePlayer key={round} source="Grammatik" exercises={set}
          topLead={<button type="button" className="chip" onClick={() => setSet(null)} aria-label={t('Beenden')} title={t('Beenden')}>←</button>}
          topInfo={<>R{round} · {Math.round(tally.correct)}/{tally.total}</>} onFinish={({ correct, total }) => {
          const xp = Math.round(correct * 4) + 3;
          actions.addXp(xp, area === 'vocab' ? 'vocab' : 'grammar');
          setTally((s) => ({ correct: s.correct + correct, total: s.total + total, xp: s.xp + xp }));
          go();
        }} />
      </>
    );
  }

  return (
    <>
      <h1><span className="h1-ico" aria-hidden>🎲</span> {t('Zufallstraining')}</h1>
      <p className="muted">{t('Jede Runde wird neu gemischt: handgeschriebene Übungen aus Grammatik und Lektionen plus automatisch erzeugte Vokabel- und Verbaufgaben. Kürzlich Gesehenes kommt erst später wieder.')}</p>
      {tally.total > 0 && <div className="card"><b>{t('Letzte Sitzung:')}</b> {round} {t('Runden')} · {Math.round(tally.correct)}/{tally.total} ✓ · +{tally.xp} XP</div>}
      <LevelTabs value={lvl} onChange={(l) => setLvl(l as Level)} />
      <h3>{t('Was üben?')}</h3>
      <div className="tabs">
        {([['mix', t('🎲 Gemischt')], ['grammar', t('📖 Grammatik')], ['vocab', t('🃏 Wortschatz')], ['verbs', t('🔁 Verben')]] as [MixArea, string][]).map(([a, l]) => <button key={a} className={area === a ? 'on' : ''} onClick={() => setArea(a)}>{l}</button>)}
      </div>
      <label className="irr-toggle"><input type="checkbox" checked={review} onChange={(e) => setReview(e.target.checked)} /> {t('Niedrigere Niveaus zur Wiederholung einmischen')}</label>
      <div className="card">
        <p className="eyebrow">{t('Aufgabenpool')}</p>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', textAlign: 'center' }}>
          <div><b>{size.crafted.toLocaleString('de-DE')}</b><br /><small className="muted">{t('Übungen')}</small></div>
          <div><b>{size.words.toLocaleString('de-DE')}</b><br /><small className="muted">{t('Vokabelaufgaben')}</small></div>
          <div><b>{size.verbs.toLocaleString('de-DE')}</b><br /><small className="muted">{t('Verbformen')}</small></div>
        </div>
      </div>
      <div className="row"><button className="btn primary" onClick={() => { setTally({ correct: 0, total: 0, xp: 0 }); setRound(0); go(); }}>{t('Los geht’s')}</button>
        {open > 0 && <Link className="btn" to="/fehler">🩹 {t('{n} Fehler wiederholen', { n: open })}</Link>}</div>
    </>
  );
}
