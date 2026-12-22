import { Link } from 'react-router-dom';
import { MasteryPanel } from '../components/MasteryPanel';
import { dailyPlan } from '../lib/weg';
import { useProgress, useT } from '../store';

/** Mein Weg: heutiger Lernplan, abgeleitet aus Kompetenzmodell, Fälligkeiten und Kursfortschritt */
export default function MeinWeg() {
  const p = useProgress();
  const t = useT();
  const plan = dailyPlan(p);
  const mins = plan.reduce((a, s) => a + s.min, 0);
  return (
    <>
      <div className="page-head"><h1><span className="h1-ico" aria-hidden>🧭</span> {t('Mein Weg')}</h1></div>
      <p className="lead">{t('Dein Plan für heute – er passt sich an, wo du sicher bist, was verblasst und was im Kurs als Nächstes kommt.')}</p>
      {plan.length === 0 ? (
        <div className="card center"><p>{t('Heute ist alles erledigt. Mach gern ein Spiel oder eine freie Wiederholung.')}</p><Link className="btn primary" to="/wiederholen">♻️ {t('Wiederholen')}</Link></div>
      ) : (
        <>
          <Link className="btn primary wide" to="/runde">🚀 {t('Als Tagesrunde am Stück üben')}</Link>
          <p className="muted small">{plan.length} {t('Schritte')} · ≈ {mins} {t('Min.')}</p>
          <div className="weg">
            {plan.map((s, i) => (
              <Link key={s.id} to={s.to} className={`card weg-step ${s.kind}`}>
                <span className="weg-n">{i + 1}</span>
                <span className="weg-ico">{s.icon}</span>
                <span className="weg-body"><b>{s.title}</b><small className="muted">{s.why}</small></span>
                <span className="weg-min">{s.min} {t('Min.')}</span>
              </Link>
            ))}
          </div>
        </>
      )}
      <h2>{t('Wie sicher bist du?')}</h2>
      <MasteryPanel limit={5} />
      <p className="muted small mt">{t('Neue Themen beginnen mit einem Vortest: Raten ist erlaubt, und wer alles kann, überspringt das Thema. Das lässt sich in den Einstellungen abschalten.')}</p>
    </>
  );
}
