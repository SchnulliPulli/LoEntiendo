import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useLevel, useProgress } from '../store';
import { levelFromXp, todayKey } from '../lib/xp';

const NAV = [
  ['/', '🏠', 'Start'],
  ['/lernpfad', '🗺️', 'Lernpfad'],
  ['/grammatik', '📖', 'Grammatik'],
  ['/wortschatz', '🧠', 'Wortschatz'],
  ['/vokabeltrainer', '🃏', 'Vokabeltrainer'],
  ['/verbentrainer', '🔁', 'Verbentrainer'],
  ['/hoeren', '🎧', 'Hören'],
  ['/lesen', '📰', 'Lesen'],
  ['/sprechen', '🎤', 'Sprechen'],
  ['/schreiben', '✍️', 'Schreiben'],
  ['/pruefungen', '🎓', 'Prüfungen'],
  ['/fortschritt', '📊', 'Fortschritt'],
  ['/sync', '💾', 'Sync & Backup'],
  ['/einstellungen', '⚙️', 'Einstellungen'],
] as const;

const PRIMARY = ['/', '/lernpfad', '/wortschatz', '/grammatik'];

export function Layout() {
  const p = useProgress();
  const [more, setMore] = useState(false);
  const loc = useLocation();
  useEffect(() => { setMore(false); window.scrollTo(0, 0); }, [loc.pathname]);
  const { lvl } = levelFromXp(p.xp);
  const level = useLevel();
  const today = p.dayXp[todayKey()] ?? 0;
  return (
    <div className="shell">
      <aside className="side">
        <NavLink to="/" className="brand">¡Lo<b>Entiendo</b>!</NavLink>
        <nav aria-label="Hauptnavigation">
          {NAV.map(([to, icon, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `${isActive ? 'active' : ''} ${PRIMARY.includes(to) ? '' : 'secondary'}`}>
              <span aria-hidden>{icon}</span><span className="lbl">{label}</span>
            </NavLink>
          ))}
          <button type="button" className="more-btn" aria-expanded={more} onClick={() => setMore(!more)}>
            <span aria-hidden>{more ? '✕' : '⋯'}</span><span className="lbl">Mehr</span>
          </button>
        </nav>
        {more && (
          <>
            <div className="scrim" onClick={() => setMore(false)} />
            <div className="sheet" role="menu">
              {NAV.filter(([to]) => !PRIMARY.includes(to)).map(([to, icon, label]) => (
                <NavLink key={to} to={to} role="menuitem" className={({ isActive }) => (isActive ? 'active' : '')}><span aria-hidden>{icon}</span><span>{label}</span></NavLink>
              ))}
            </div>
          </>
        )}
      </aside>
      <div className="main">
        <header className="top">
          <span title="Tage in Folge">🔥 {p.streak}</span>
          <span title="Heute / Tagesziel">🎯 {today}/{p.settings.dailyGoalXp} XP</span>
          <span title="Gesamt-XP">⭐ {p.xp} · Lv {lvl}</span>
          <NavLink to="/einstellungen" className="badge" title="Mein Kurs-Level">{level}</NavLink>
        </header>
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
