import { Link } from 'react-router-dom';
import { nextUp } from '../lib/nextUp';
import { todayKey } from '../lib/xp';
import { useProgress } from '../store';
import { Ring } from './Ring';
import { BuddyBubble, JokeBubble } from './Buddy';
import { buddyLine } from '../lib/buddy';
import { sfx } from '../lib/sfx';
import { useEffect, useMemo, useState } from 'react';

export function Result({ correct, total, xp, backTo, backLabel, onRetry }: { correct: number; total: number; xp: number; backTo: string; backLabel: string; onRetry?: () => void }) {
  const p = useProgress();
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const today = p.dayXp[todayKey()] ?? 0, goal = p.settings.dailyGoalXp;
  const left = Math.max(0, goal - today);
  const nx = nextUp(p);
  const playful = p.settings.style === 'playful' && p.settings.buddy;
  const line = useMemo(() => buddyLine(pct >= 90 ? 'great' : pct >= 50 ? 'good' : 'low'), [pct]);
  useEffect(() => { sfx('finish'); }, []);
  const [joking, setJoking] = useState(false);
  return (
    <div className="card result center">
      {playful && (joking ? <JokeBubble size={130} /> : <BuddyBubble line={line} mood={pct >= 80 ? 'cheer' : pct >= 50 ? 'happy' : 'think'} size={130} auto>{p.settings.jokes !== 'off' && <button type="button" className="b-btn" onClick={() => setJoking(true)}>😂 Witz als Belohnung</button>}</BuddyBubble>)}
      <Ring pct={pct / 100} size={playful ? 90 : 120} stroke={12}><b className="ring-num">{pct}%</b></Ring>
      <h2>{pct === 100 ? '¡Perfecto! 🏆' : pct >= 80 ? '¡Excelente! 🎉' : pct >= 50 ? '¡Bien hecho! 👍' : 'Fast – nochmal und du hast es 💪'}</h2>
      <p className="muted">{correct.toFixed(correct % 1 ? 1 : 0)} von {total} richtig</p>
      <div className="gains"><span className="gain xp">+{xp} XP</span><span className="gain">🔥 {p.streak} Tage</span></div>
      <div className="goalbar"><div className="meter"><span style={{ width: `${Math.min(100, (today / goal) * 100)}%` }} /></div>
        <small className="muted">{left > 0 ? `Noch ${left} XP bis zum Tagesziel` : 'Tagesziel erreicht ✓'}</small></div>
      <div className="stack">
        {onRetry && pct < 100 && <button className="btn primary" onClick={onRetry}>Nochmal – diesmal besser</button>}
        <Link className={`btn ${onRetry && pct < 100 ? '' : 'primary'}`} to={nx.to}>{nx.icon} Weiter: {nx.title}</Link>
        {onRetry && pct === 100 && <button className="btn" onClick={onRetry}>Noch eine Runde</button>}
        <Link className="btn ghost" to={backTo}>{backLabel}</Link>
      </div>
    </div>
  );
}
