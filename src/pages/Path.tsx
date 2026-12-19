import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { useChest } from '../components/Chest';
import { LevelTabs } from '../components/LevelTabs';
import { RoadMap } from '../components/RoadMap';
import { REGIONS, currentStop, levelPct, unitsOf, type UnitPlan } from '../lib/plan';
import { fixStations } from '../lib/weg';
import { actions, useLevel, useProgress, useT } from '../store';
import { LEVEL_INFO, type Level } from '../types';

const VKEY = 'loentiendo:pathview';

export default function Path() {
  const p = useProgress();
  const fixes = fixStations(p);
  const t = useT();
  const mine = useLevel();
  const [view, setView] = useState<'map' | 'list'>(() => (localStorage.getItem(VKEY) as 'map' | 'list') || 'map');
  const [lvl, setLvl] = useState<Level>(mine);
  const [sel, setSel] = useState<UnitPlan | null>(null);
  const chest = useChest();
  const cur = currentStop(p);
  const curU = unitsOf(p, cur.level).find((u) => u.unit.n === cur.unit);
  const pick = (v: 'map' | 'list') => { setView(v); localStorage.setItem(VKEY, v); };

  return (
    <>
      <div className="page-head"><h1>{t('Kurs')}</h1>
        <div className="seg"><button className={view === 'map' ? 'on' : ''} onClick={() => pick('map')}>🗺️ {t('Karte')}</button><button className={view === 'list' ? 'on' : ''} onClick={() => pick('list')}>☰ {t('Liste')}</button></div></div>

      {curU && (
        <div className={`card here-card${view === 'map' ? ' jumpable' : ''}`} style={{ ['--rc' as string]: REGIONS[cur.level].color }}
          {...(view === 'map' ? { role: 'button', tabIndex: 0, 'aria-label': t('Zur aktuellen Stelle springen'), onClick: (e: React.MouseEvent) => { if (!(e.target as HTMLElement).closest('a')) window.dispatchEvent(new Event('loentiendo:jump-current')); }, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.dispatchEvent(new Event('loentiendo:jump-current')); } } } : {})}>
          <span className="hc-pin">📍</span>
          <span className="hc-body"><small>{t('Du bist hier')} · {cur.level} · {t('Einheit')} {cur.unit}</small><b>{t(curU.unit.title)}</b>
            <span className="meter"><span style={{ width: `${Math.round(levelPct(p, cur.level) * 100)}%` }} /></span>
            <small>{Math.round(levelPct(p, cur.level) * 100)}% {t('von')} {cur.level} · {REGIONS[cur.level].place}</small></span>
          {curU.next && <Link className="btn primary hc-go" to={curU.next.to}>▶</Link>}
        </div>
      )}

      {view === 'map' ? (
        <RoadMap onSelect={setSel} onChest={(l) => chest.show(`lvl-${l}`, 'big', t('{l} geschafft – Meilenstein!', { l }))} />
      ) : (
        <>
          <LevelTabs value={lvl} onChange={(l) => { if (l !== 'all') setLvl(l); }} />
          <div className="units">
            {unitsOf(p, lvl).map((u) => (<Fragment key={u.id}>
              <button type="button" className={`card row-item unit-row ${u.level === cur.level && u.unit.n === cur.unit ? 'current' : ''}`} onClick={() => setSel(u)}>
                <span className={`num ${u.complete ? 'done' : ''}`}>{u.complete ? '✓' : u.unit.n}</span>
                <span className="ua-title"><b>{t(u.unit.title)}</b><small>{u.done}/{u.total} {t('erledigt')} · {u.learned}/{u.words} {t('Wörter')}</small>
                  <span className="meter"><span style={{ width: `${Math.round(u.pct * 100)}%` }} /></span></span>
                <span>›</span>
              </button>
              {fixes.filter((z) => z.level === u.level && z.unit === u.unit.n).map((z) => <Link key={z.key} to={z.to} className="card row-item rv-row fix-row"><span className="num">🩹</span><span className="ua-title"><b>{t('Förder-Lektion')}</b><small>{z.title} · {Math.round(z.pct * 100)} %</small></span><span>›</span></Link>)}
              {u.unit.n % 2 === 0 && <Link to={`/wiederholen?level=${u.level}&upto=${u.unit.n}`} className="card row-item rv-row"><span className="num">♻️</span><span className="ua-title"><b>{t('Wiederholen')}</b><small>{t('Einheit')} 1–{u.unit.n}</small></span><span>›</span></Link>}
            </Fragment>))}
          </div>
          <p className="muted small center">{lvl} · {t(LEVEL_INFO[lvl].name)}</p>
        </>
      )}

      {sel && <UnitSheet u={sel} onClose={() => setSel(null)} onChest={() => chest.show(sel.id, 'small', t('Einheit {n} abgeschlossen!', { n: sel.unit.n }))} />}
      {chest.el}
    </>
  );
}

function UnitSheet({ u, onClose, onChest }: { u: UnitPlan; onClose: () => void; onChest: () => void }) {
  const p = useProgress();
  const t = useT();
  const isMine = p.settings.courseLevel === u.level && p.settings.courseUnit === u.unit.n;
  return (
    <>
      <div className="us-scrim" onClick={onClose} />
      <div className="unit-sheet" role="dialog" aria-label={u.unit.title}>
        <div className="us-head" style={{ ['--rc' as string]: REGIONS[u.level].color }}>
          <span className={`num ${u.complete ? 'done' : ''}`}>{u.complete ? '✓' : u.unit.n}</span>
          <span><small>{u.level} · {t('Einheit')} {u.unit.n} · {Math.round(u.pct * 100)}%</small><b>{t(u.unit.title)}</b></span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('Schließen')}>✕</button>
        </div>
        {u.complete && !p.chests[u.id] && <button type="button" className="btn primary wide chest-cta" onClick={onChest}>🎁 {t('Truhe öffnen!')}</button>}
        {u.next && <Link className="btn primary wide" to={u.next.to}>▶ {t('Weiter')}: {t(u.next.title)}</Link>}
        <div className="ua-body">
          {u.lessons.map((l) => (
            <Link key={l.id} to={`/lektion/${l.id}`} className="ua-row">
              <span className="ua-ico">{p.lessons[l.id] ? '✅' : '🗺️'}</span>
              <span><b>{t('Lektion')}: {l.title}</b><small>{l.objective}</small></span>
              <span className="g-score">{p.lessons[l.id] ? `${Math.round(p.lessons[l.id].best * 100)}%` : '›'}</span>
            </Link>
          ))}
          {u.grammar.map((g) => (
            <Link key={g.id} to={`/grammatik/${g.id}`} className="ua-row">
              <span className="ua-ico">{p.grammar[g.id] ? '✅' : '📖'}</span>
              <span><b>{g.title}</b><small>{g.summary}</small></span>
              <span className={`g-score ${p.grammar[g.id] ? 'done' : ''}`}>{p.grammar[g.id] ? `${Math.round(p.grammar[g.id].best * 100)}%` : '›'}</span>
            </Link>
          ))}
          {fixStations(p).filter((z) => z.level === u.level && z.unit === u.unit.n).map((z) => (
            <Link key={z.key} to={z.to} className="ua-row"><span className="ua-ico">🩹</span><span><b>{t('Förder-Lektion')}</b><small>{z.title}</small></span><span className="g-score">›</span></Link>
          ))}
          <Link to={`/wiederholen?level=${u.level}&upto=${u.unit.n}`} className="ua-row">
            <span className="ua-ico">♻️</span>
            <span><b>{t('Wiederholen')}</b><small>{t('Alles bis einschließlich dieser Einheit auffrischen')}</small></span>
            <span className="g-score">›</span>
          </Link>
          {u.words > 0 && (
            <div className="ua-row static">
              <span className="ua-ico">🧠</span>
              <span><b>{t('Wortschatz')}</b><small>{u.learned}/{u.words} {t('Wörter')} · {u.unit.topics.join(' · ')}</small><span className="meter"><span style={{ width: `${(u.learned / u.words) * 100}%` }} /></span></span>
              <span className="row tight"><Link className="chip" to={`/wortschatz?level=${u.level}&unit=${u.unit.n}`}>{t('Liste')}</Link><Link className="chip" to={`/wortschatz?level=${u.level}&unit=${u.unit.n}&quiz=1`}>Quiz</Link></span>
            </div>
          )}
        </div>
        {!isMine && <button type="button" className="chip" onClick={() => { actions.setSettings({ courseLevel: u.level, courseUnit: u.unit.n }); onClose(); }}>📍 {t('Hier bin ich gerade im Kurs')}</button>}
      </div>
    </>
  );
}
