import { MicConsent } from './MicConsent';
import { Suspense, useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useLevel, useProgress } from '../store';
import { levelFromXp, todayKey } from '../lib/xp';
import { Celebrations } from './Celebrations';
import { NAV_GROUPS, TABBAR } from './nav';

export function Layout() {
  const p = useProgress();
  const [more, setMore] = useState(false);
  const loc = useLocation();
  useEffect(() => { setMore(false); window.scrollTo(0, 0); }, [loc.pathname]);
  const { lvl } = levelFromXp(p.xp);
  const level = useLevel();
  const today = p.dayXp[todayKey()] ?? 0;
  const inTab = (m: string[]) => m.some((x) => (x === '/' ? loc.pathname === '/' : loc.pathname.startsWith(x)));
  const tabActive = TABBAR.some((t) => inTab(t.match));
  return (
    <div className="shell">
      <aside className="side">
        <NavLink to="/" className="brand">¡Lo<b>Entiendo</b>!</NavLink>
        <nav aria-label="Hauptnavigation" className="side-nav">
          {NAV_GROUPS.map((g, gi) => (
            <div key={gi} className="nav-group">
              {g.title && <p className="nav-title">{g.title}</p>}
              {g.items.map(([to, icon, label]) => (
                <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
                  <span aria-hidden>{icon}</span><span>{label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <nav className="tabbar" aria-label="Hauptnavigation">
        {TABBAR.map((t) => (
          <NavLink key={t.to} to={t.to} className={() => (inTab(t.match) && !more ? 'active' : '')}><span aria-hidden>{t.icon}</span><span>{t.label}</span></NavLink>
        ))}
        <button type="button" className={more || !tabActive ? 'active' : ''} aria-expanded={more} onClick={() => setMore(!more)}><span aria-hidden>{more ? '✕' : '☰'}</span><span>Mehr</span></button>
      </nav>
      {more && (
        <>
          <div className="scrim" onClick={() => setMore(false)} />
          <div className="sheet" role="menu">
            {NAV_GROUPS.filter((g) => g.title).map((g) => (
              <div key={g.title} className="sheet-group">
                <p className="nav-title">{g.title}</p>
                <div className="sheet-grid">
                  {g.items.map(([to, icon, label]) => (
                    <NavLink key={to} to={to} role="menuitem" className={({ isActive }) => (isActive ? 'active' : '')}><span aria-hidden>{icon}</span><span>{label}</span></NavLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      <div className="main">
        <header className="top">
          <NavLink to="/" className="brand mobile-brand">¡Lo<b>Entiendo</b>!</NavLink>
          <div className="stat-pills">
            <NavLink to="/nachschlagen" className="spill search-pill" title="Grammatik nachschlagen" aria-label="Nachschlagen">🔍</NavLink>
            <span className={`spill fire ${p.streak > 0 && today > 0 ? 'lit' : ''}`} title="Tage in Folge">🔥 {p.streak}</span>
            <span className="spill goal-pill" title="Heute / Tagesziel">🎯 {Math.min(today, p.settings.dailyGoalXp)}/{p.settings.dailyGoalXp}</span>
            <NavLink to="/fortschritt" className="spill" title="Gesamt-XP">⭐ {p.xp} <small>Lv {lvl}</small></NavLink>
            <NavLink to="/einstellungen" className="spill lvl" title="Mein Kurs-Level">{level}</NavLink>
          </div>
        </header>
        <main className="content"><Suspense fallback={<div className="page-load" aria-label="Lädt …"><i /></div>}><Outlet /></Suspense></main>
        <MicConsent />
      </div>
      <Celebrations />
    </div>
  );
}
