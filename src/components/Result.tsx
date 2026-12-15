import { Link } from 'react-router-dom';

export function Result({ correct, total, xp, backTo, backLabel, onRetry }: { correct: number; total: number; xp: number; backTo: string; backLabel: string; onRetry?: () => void }) {
  const pct = total ? Math.round((correct / total) * 100) : 0;
  return (
    <div className="card center">
      <h2>{pct >= 80 ? '¡Excelente! 🎉' : pct >= 50 ? '¡Bien hecho! 👍' : 'Weiter üben 💪'}</h2>
      <p className="big">{correct.toFixed(correct % 1 ? 1 : 0)} / {total} ({pct} %)</p>
      <p>+{xp} XP</p>
      <div className="row center">
        {onRetry && <button className="btn" onClick={onRetry}>Nochmal</button>}
        <Link className="btn primary" to={backTo}>{backLabel}</Link>
      </div>
    </div>
  );
}
