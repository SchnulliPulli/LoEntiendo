import { Link } from 'react-router-dom';
import { NAV_GROUPS } from '../components/nav';
import { isDue } from '../lib/srs';
import { useProgress, useT } from '../store';

/** Übersicht „Üben“ (vor allem für die Handy-Navigation) */
export default function Practice() {
  const p = useProgress();
  const t = useT();
  const due = Object.values(p.cards).filter(isDue).length;
  const open = Object.values(p.mistakes).filter((m) => !m.healed).length;
  /* Spiele stehen in der Tab-Leiste, die Verben-Mindmap ist im Verbentrainer verlinkt */
  const badge: Record<string, string> = { '/vokabeltrainer': due ? t('{n} fällig', { n: due }) : '', '/fehler': open ? t('{n} offen', { n: open }) : '' };
  return (
    <>
      <h1>{t('Üben')}</h1>
      {NAV_GROUPS.filter((g) => g.title && g.title !== 'Mein Bereich').map((g) => (
        <section key={g.title} className="hub-group">
          <p className="eyebrow">{t(g.title!)}</p>
          <div className="hub-grid">
            {g.items.filter(([to]) => to !== '/spiele' && to !== '/verben-karte').map(([to, icon, label, sub]) => (
              <Link key={to} to={to} className="hub-tile">
                <span className="ht-ico">{icon}</span>
                <span className="ht-body"><b>{t(label)}</b>{(badge[to] || sub) && <small className={badge[to] ? 'hot' : ''}>{badge[to] || t(sub!)}</small>}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
