import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { Result } from '../components/Result';
import { shuffle } from '../lib/normalize';
import { actions, useProgress, useT } from '../store';
import type { Exercise, Mistake } from '../types';

/** Kurzer Text, der eine Aufgabe in der Liste wiedererkennbar macht */
export function exLabel(ex: Exercise): string {
  switch (ex.type) {
    case 'gap': return ex.text;
    case 'listen': return `🎧 ${ex.question ?? ex.speak}`;
    case 'speak': return `🎤 ${ex.target}`;
    case 'transform': return `🔧 ${ex.source}`;
    case 'error': return `🔎 ${ex.text}`;
    default: return ex.prompt;
  }
}

type Order = 'random' | 'often' | 'old';
const DAY = 86400000;

/** Fehlertraining: alles, was irgendwo falsch war, kommt hier wieder – bis es 2× richtig sitzt */
export default function Mistakes() {
  const p = useProgress();
  const t = useT();
  const [src, setSrc] = useState('all');
  const [order, setOrder] = useState<Order>('random');
  const [size, setSize] = useState(15);
  const [run, setRun] = useState<Exercise[] | null>(null);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const [showAll, setShowAll] = useState(false);

  const all = Object.values(p.mistakes);
  const open = all.filter((m) => !m.healed);
  const healed = all.length - open.length;
  const healedWeek = all.filter((m) => m.healed && Date.now() - m.healed < 7 * DAY).length;
  const sources = useMemo(() => {
    const c: Record<string, number> = {};
    open.forEach((m) => { c[m.src] = (c[m.src] ?? 0) + 1; });
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, [open]);
  const sel = open.filter((m) => src === 'all' || m.src === src);
  const sorted = (xs: Mistake[]) => (order === 'often' ? [...xs].sort((a, b) => b.n - a.n) : order === 'old' ? [...xs].sort((a, b) => a.at - b.at) : shuffle(xs));

  const start = () => { setRes(null); setRun(sorted(sel).slice(0, size).map((m) => m.ex)); };

  if (run) {
    return (
      <>
        <p><button className="chip" onClick={() => setRun(null)}>{t('← Fehlertraining')}</button></p>
        <ExercisePlayer source={t('Fehlertraining')} exercises={run} onFinish={({ correct, total }) => {
          const xp = Math.round(correct * 5) + 3;
          actions.addXp(xp, 'grammar');
          setRes({ correct, total, xp });
          setRun(null);
        }} />
      </>
    );
  }

  return (
    <>
      <h1><span className="h1-ico" aria-hidden>🩹</span> {t('Fehlertraining')}</h1>
      <p className="muted">{t('Alles, was du irgendwo in der App falsch hattest, landet hier. Eine Aufgabe gilt als geheilt, wenn du sie zweimal hintereinander richtig löst.')}</p>
      {res && <Result correct={res.correct} total={res.total} xp={res.xp} backTo="/fehler" backLabel="Fehlertraining" onRetry={sel.length ? start : undefined} />}

      <div className="card">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', textAlign: 'center' }}>
          <div><b style={{ color: open.length ? 'var(--bad)' : undefined }}>{open.length}</b><br /><small className="muted">{t('offen')}</small></div>
          <div><b style={{ color: 'var(--ok)' }}>{healed}</b><br /><small className="muted">{t('geheilt')}</small></div>
          <div><b>{healedWeek}</b><br /><small className="muted">{t('diese Woche')}</small></div>
        </div>
        {all.length > 0 && <div className="meter"><span style={{ width: `${(healed / all.length) * 100}%` }} /></div>}
      </div>

      {open.length === 0 ? (
        <div className="card center">
          <p className="big">🎉</p>
          <p>{all.length ? t('Keine offenen Fehler – alles geheilt!') : t('Noch keine Fehler gesammelt. Übe ganz normal – Fehler landen automatisch hier.')}</p>
          <div className="row" style={{ justifyContent: 'center' }}><Link className="btn primary" to="/mix">🎲 {t('Zufallstraining')}</Link></div>
        </div>
      ) : (
        <>
          <h3>{t('Woher?')}</h3>
          <div className="tabs">
            <button className={src === 'all' ? 'on' : ''} onClick={() => setSrc('all')}>{t('Alle')} ({open.length})</button>
            {sources.map(([s, n]) => <button key={s} className={src === s ? 'on' : ''} onClick={() => setSrc(s)}>{t(s)} ({n})</button>)}
          </div>
          <h3>{t('Reihenfolge')}</h3>
          <div className="tabs">
            {([['random', t('🎲 Zufällig')], ['often', t('🔥 Häufigste zuerst')], ['old', t('⏳ Älteste zuerst')]] as [Order, string][]).map(([o, l]) => <button key={o} className={order === o ? 'on' : ''} onClick={() => setOrder(o)}>{l}</button>)}
          </div>
          <div className="tabs">{[10, 15, 25, 40].map((n) => <button key={n} className={size === n ? 'on' : ''} onClick={() => setSize(n)}>{n} {t('Aufgaben')}</button>)}</div>
          <div className="row"><button className="btn primary" onClick={start}>{t('Fehler üben')} ({Math.min(size, sel.length)})</button></div>

          <h3>{t('Deine Fehlerliste')}</h3>
          <ul className="mistake-list">
            {[...sel].sort((a, b) => b.n - a.n || b.at - a.at).slice(0, showAll ? 400 : 25).map((m) => (
              <li key={m.ex.id}>
                <span className="ml-text">{exLabel(m.ex)}</span>
                <span className="ml-meta">
                  <small className="badge">{t(m.src)}</small>
                  <small className="muted">{m.n}× ✗{m.ok ? ` · ${m.ok}/2 ✓` : ''}</small>
                  <button className="chip" aria-label={t('Entfernen')} title={t('Kann ich – entfernen')} onClick={() => actions.removeMistake(m.ex.id)}>✓</button>
                </span>
              </li>
            ))}
          </ul>
          {sel.length > 25 && !showAll && <button className="chip" onClick={() => setShowAll(true)}>{t('Alle {n} anzeigen', { n: sel.length })}</button>}
        </>
      )}
    </>
  );
}
