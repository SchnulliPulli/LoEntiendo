import { Link } from 'react-router-dom';
import { NAV_GROUPS } from '../components/nav';
import { isDue } from '../lib/srs';
import { useProgress } from '../store';

/** Übersicht „Üben“ (vor allem für die Handy-Navigation) */
export default function Practice() {
  const p = useProgress();
  const due = Object.values(p.cards).filter(isDue).length;
  const badge: Record<string, string> = { '/vokabeltrainer': due ? `${due} fällig` : '' };
  return (
    <>
      <h1>Üben</h1>
      {NAV_GROUPS.filter((g) => g.title && g.title !== 'Mein Bereich').map((g) => (
        <section key={g.title} className="hub-group">
          <p className="eyebrow">{g.title}</p>
          <div className="hub-grid">
            {g.items.map(([to, icon, label, sub]) => (
              <Link key={to} to={to} className="hub-tile">
                <span className="ht-ico">{icon}</span>
                <span className="ht-body"><b>{label}</b>{(badge[to] || sub) && <small className={badge[to] ? 'hot' : ''}>{badge[to] || sub}</small>}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
