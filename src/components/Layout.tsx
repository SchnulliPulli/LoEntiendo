import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useLevel, useProgress } from '../store';
import { levelFromXp, todayKey } from '../lib/xp';
import { Celebrations } from './Celebrations';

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

const PRIMARY = ['/', '/lernpfad', '/vokabeltrainer', '/fortschritt'];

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
          <NavLink to="/" className="brand mobile-brand">¡Lo<b>Entiendo</b>!</NavLink>
          <div className="stat-pills">
            <span className={`spill fire ${p.streak > 0 && today > 0 ? 'lit' : ''}`} title="Tage in Folge">🔥 {p.streak}</span>
            <span className="spill" title="Heute / Tagesziel">🎯 {Math.min(today, p.settings.dailyGoalXp)}/{p.settings.dailyGoalXp}</span>
            <NavLink to="/fortschritt" className="spill" title="Gesamt-XP">⭐ {p.xp} <small>Lv {lvl}</small></NavLink>
            <NavLink to="/einstellungen" className="spill lvl" title="Mein Kurs-Level">{level}</NavLink>
          </div>
        </header>
        <main className="content"><Outlet /></main>
      </div>
      <Celebrations />
    </div>
  );
}
