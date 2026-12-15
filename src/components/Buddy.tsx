import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { buddySay } from '../lib/voice';
import { useProgress } from '../store';

export type Mood = 'idle' | 'happy' | 'cheer' | 'sad' | 'think' | 'wow';
const Buddy3D = lazy(() => import('./Buddy3D'));

const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
const FACE: Record<Mood, string> = { idle: '🙂', happy: '😄', cheer: '🤩', sad: '🥺', think: '🤔', wow: '😮' };
function Fallback({ mood, size }: { mood: Mood; size: number }) {
  return <div className="buddy-fallback" style={{ width: size, height: size, fontSize: size * 0.45 }} aria-hidden><span>🐱</span><small>{FACE[mood]}</small></div>;
}
class Guard extends Component<{ fallback: ReactNode; children: ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  render() { return this.state.err ? this.props.fallback : this.props.children; }
}

/** Die 3D-Lernpartnerin Lola */
export function Buddy({ mood = 'idle', size = 120 }: { mood?: Mood; size?: number }) {
  const fb = <Fallback mood={mood} size={size} />;
  if (!webgl) return fb;
  return <Guard fallback={fb}><Suspense fallback={fb}><Buddy3D mood={mood} size={size} /></Suspense></Guard>;
}

export interface Line { es: string; de: string }

/** Lola mit Sprechblase. `auto` = spricht von selbst (wenn Sprachausgabe an). */
export function BuddyBubble({ line, mood = 'idle', size = 110, auto = false, children, compact }: { line: Line; mood?: Mood; size?: number; auto?: boolean; children?: ReactNode; compact?: boolean }) {
  const { settings } = useProgress();
  const [de, setDe] = useState(false);
  useEffect(() => { if (auto && settings.sounds) buddySay(line.es, settings); setDe(false); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [line.es]);
  return (
    <div className={`buddy-row ${compact ? 'compact' : ''}`}>
      <Buddy mood={mood} size={size} />
      <div className="bubble">
        <p className="b-es">{line.es}</p>
        {de && <p className="b-de">{line.de}</p>}
        <div className="b-actions">
          <button type="button" className="b-btn" onClick={() => buddySay(line.es, settings)} aria-label="Vorlesen">🔊</button>
          <button type="button" className={`b-btn ${de ? 'on' : ''}`} onClick={() => setDe(!de)}>DE</button>
          {children}
        </div>
      </div>
    </div>
  );
}
