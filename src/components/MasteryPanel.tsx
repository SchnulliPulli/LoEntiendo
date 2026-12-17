import { Link } from 'react-router-dom';
import { strengths, topicTitle } from '../lib/mastery';
import { useProgress, useT } from '../store';

/** Kompetenzmodell sichtbar machen: Sicherheit je Thema, verblassende Themen, Auffrischen mit einem Klick */
export function MasteryPanel({ limit = 8 }: { limit?: number }) {
  const p = useProgress();
  const t = useT();
  const all = strengths(p);
  if (!all.length) return <div className="card"><p className="muted">{t('Sobald du Aufgaben löst, misst die App hier, wie sicher du in jedem Thema bist – und wann es Zeit zum Auffrischen ist.')}</p></div>;
  const fading = all.filter((x) => x.fading);
  return (
    <div className="card mastery">
      {fading.length > 0 && <Link className="btn primary wide" to={`/wiederholen?focus=${fading.slice(0, 6).map((x) => x.key).join(',')}`}>♻️ {t('{n} Themen auffrischen', { n: Math.min(6, fading.length) })}</Link>}
      <div className="ms-list">
        {all.slice(0, limit).map((x) => (
          <Link key={x.key} to={`/wiederholen?focus=${x.key}`} className="ms-row" title={t('Jetzt auffrischen')}>
            <span className="ms-t"><b>{topicTitle(x.key)}</b><small>{x.m.n} {t('Antworten')} · {t('Gedächtnis')} {Math.round(x.r * 100)}%{x.fading ? ` · ${t('verblasst')}` : ''}</small></span>
            <span className="ms-bar"><span style={{ width: `${Math.round(x.strength * 100)}%` }} className={x.strength < 0.5 ? 'low' : x.strength < 0.75 ? 'mid' : 'high'} /></span>
            <span className="ms-pct">{Math.round(x.strength * 100)}%</span>
          </Link>
        ))}
      </div>
      {all.length > limit && <small className="muted">{t('… und {n} weitere Themen', { n: all.length - limit })}</small>}
      <small className="muted">{t('Sicherheit × Gedächtnis: Das Gedächtnis sinkt mit der Zeit und stabilisiert sich, je öfter du ein Thema mit Abstand richtig löst.')}</small>
    </div>
  );
}
