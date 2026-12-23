import { MicConsent } from './MicConsent';
import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { actions, useLevel, useProgress, useT } from '../store';
import { levelFromXp, todayKey } from '../lib/xp';
import { Celebrations } from './Celebrations';
import { NAV_GROUPS, TABBAR } from './nav';
import { Tour } from './Tour';
import { LolaPeek } from './LolaPeek';
import { ImmersiveBar, ImmersiveBg } from './Immersive';
import { FxLayer } from './FxLayer';
import { useImmersiveState } from '../lib/immersive';

export function Layout() {
  const p = useProgress();
  const t = useT();
  const imm = useImmersiveState();
  const focus = imm.n > 0;
  const [more, setMore] = useState(false);
  const [mini, setMini] = useState(() => localStorage.getItem('loentiendo:side') === 'mini');
  const toggleSide = () => setMini((m) => { localStorage.setItem('loentiendo:side', m ? 'full' : 'mini'); return !m; });
  const loc = useLocation();
  useEffect(() => { setMore(false); window.scrollTo(0, 0); }, [loc.pathname]);
  // Eingabefeld bleibt über der Handy-Tastatur sichtbar
  useEffect(() => {
    const isField = (el: Element | null): el is HTMLElement =>
      !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') &&
      (el as HTMLInputElement).type !== 'checkbox' && (el as HTMLInputElement).type !== 'radio';
    let t = 0;
    const reveal = () => {
      const el = document.activeElement;
      if (!isField(el)) return;
      const vv = window.visualViewport;
      const r = el.getBoundingClientRect();
      const vh = vv ? vv.height : window.innerHeight;
      if (r.bottom > vh - 70 || r.top < 60) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    };
    const kbFlag = () => window.setTimeout(() => document.documentElement.classList.toggle('kb', isField(document.activeElement)), 30);
    document.addEventListener('focusin', kbFlag); document.addEventListener('focusout', kbFlag);
    const later = () => { window.clearTimeout(t); t = window.setTimeout(reveal, 280); };
    // Antwort-Buttons nicht „hängen“ lassen (Fokus/Hover-Zustand nach dem Tippen)
    const unstick = (e: MouseEvent) => { const b = (e.target as HTMLElement | null)?.closest('.options button, .duo button, .syl-row button, .opt'); if (b) (b as HTMLElement).blur(); };
    // Keine Autofill-Leiste (Passwörter/Zahlung/Adresse) über der Tastatur
    const noFill = (e: Event) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && (el as HTMLInputElement).type !== 'password' && !el.dataset.nofill) {
        el.dataset.nofill = '1';
        el.setAttribute('autocomplete', 'off');
        el.setAttribute('data-lpignore', 'true'); el.setAttribute('data-1p-ignore', 'true'); el.setAttribute('data-form-type', 'other');
      }
    };
    document.addEventListener('pointerdown', noFill, true);
    document.addEventListener('focusin', noFill, true);
    const unfocus = () => window.setTimeout(() => { const el = document.activeElement as HTMLElement | null; if (el && el.closest?.('.options, .duo, .syl-row')) el.blur(); }, 60);
    document.addEventListener('pointerup', unfocus);
    // 3D-Neigung: Kacheln kippen leicht zum Finger/Mauszeiger
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tiltEl: HTMLElement | null = null;
    const TILT = '.tile, .hub-tile, .game-tile, .card.hero, .here-card, .fcard, .buddy-pick button';
    const tilt = (e: PointerEvent) => {
      if (calm || document.documentElement.dataset.style === 'academic') return;
      const el = (e.target as HTMLElement | null)?.closest?.(TILT) as HTMLElement | null;
      if (tiltEl && tiltEl !== el) { tiltEl.style.transform = ''; tiltEl.classList.remove('tilting'); }
      tiltEl = el;
      if (!el || (e.pointerType !== 'mouse' && e.buttons === 0 && e.type === 'pointermove')) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add('tilting');
      el.style.transform = `perspective(700px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg) translateZ(0) scale(1.015)`;
    };
    const untilt = () => { if (tiltEl) { tiltEl.style.transform = ''; tiltEl.classList.remove('tilting'); tiltEl = null; } };
    document.addEventListener('pointermove', tilt, { passive: true });
    document.addEventListener('pointerdown', tilt, { passive: true });
    document.addEventListener('pointerup', untilt);
    document.addEventListener('pointercancel', untilt);
    document.documentElement.addEventListener('pointerleave', untilt);
    document.addEventListener('click', unstick);
    document.addEventListener('focusin', later);
    window.visualViewport?.addEventListener('resize', later);
    return () => {
      document.removeEventListener('focusin', kbFlag); document.removeEventListener('focusout', kbFlag);
    document.removeEventListener('click', unstick);
    document.removeEventListener('pointerup', unfocus);
    document.removeEventListener('pointermove', tilt); document.removeEventListener('pointerdown', tilt);
    document.removeEventListener('pointerup', untilt); document.removeEventListener('pointercancel', untilt);
    document.documentElement.removeEventListener('pointerleave', untilt);
    document.removeEventListener('pointerdown', noFill, true);
    document.removeEventListener('focusin', noFill, true);
    document.removeEventListener('focusin', later);
      window.visualViewport?.removeEventListener('resize', later);
      window.clearTimeout(t);
    };
  }, []);
  const { lvl } = levelFromXp(p.xp);
  const level = useLevel();
  const today = p.dayXp[todayKey()] ?? 0;
  const inTab = (m: string[]) => m.some((x) => (x === '/' ? loc.pathname === '/' : loc.pathname.startsWith(x)));
  const tabActive = TABBAR.some((t) => inTab(t.match));
  return (
    <div className={`shell${mini ? ' side-mini' : ''}${focus ? ` imm imm-${imm.theme} sty-${p.settings.style}` : ''}`}>
      {focus && p.settings.style === 'playful' && imm.theme !== 'grammar' && <ImmersiveBg theme={imm.theme} />}
      {!focus && p.settings.style === 'playful' && (p.settings.look ?? 'aurora') === 'aurora' && <div className="orbs" aria-hidden><i /><i /><i /><i /><i /></div>}
      {focus && <ImmersiveBar />}
      <aside className="side">
        <div className="side-head">
          <NavLink to="/" className="brand" title="¡LoEntiendo!">{mini ? <>¡L<b>E</b>!</> : <>¡Lo<b>Entiendo</b>!</>}</NavLink>
          <button type="button" className="side-toggle" onClick={toggleSide} aria-expanded={!mini} aria-label={mini ? t('Navigation ausklappen') : t('Navigation einklappen')} title={mini ? t('Navigation ausklappen') : t('Navigation einklappen')}>{mini ? '»' : '«'}</button>
        </div>
        <nav aria-label={t('Hauptnavigation')} className="side-nav">
          {NAV_GROUPS.map((g, gi) => (
            <div key={gi} className="nav-group">
              {g.title && <p className="nav-title">{t(g.title)}</p>}
              {g.items.map(([to, icon, label]) => (
                <NavLink key={to} to={to} end={to === '/'} title={mini ? t(label) : undefined} className={({ isActive }) => (isActive ? 'active' : '')}>
                  <span aria-hidden>{icon}</span><span>{t(label)}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <nav className="tabbar" aria-label={t('Hauptnavigation')}>
        {TABBAR.map((tb) => (
          <NavLink key={tb.to} to={tb.to} className={() => (inTab(tb.match) && !more ? 'active' : '')}><span aria-hidden>{tb.icon}</span><span>{t(tb.label)}</span></NavLink>
        ))}
        <button type="button" className={more || !tabActive ? 'active' : ''} aria-expanded={more} onClick={() => setMore(!more)}><span aria-hidden>{more ? '✕' : '☰'}</span><span>{t('Mehr')}</span></button>
      </nav>
      {more && (
        <>
          <div className="scrim" onClick={() => setMore(false)} />
          <div className="sheet" role="menu">
            {NAV_GROUPS.filter((g) => g.title).map((g) => (
              <div key={g.title} className="sheet-group">
                <p className="nav-title">{t(g.title!)}</p>
                <div className="sheet-grid">
                  {g.items.map(([to, icon, label]) => (
                    <NavLink key={to} to={to} role="menuitem" className={({ isActive }) => (isActive ? 'active' : '')}><span aria-hidden>{icon}</span><span>{t(label)}</span></NavLink>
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
            <NavLink to="/nachschlagen" className="spill search-pill" title={t('Grammatik nachschlagen')} aria-label={t('Nachschlagen')}>🔍</NavLink>
            <span className={`spill fire ${p.streak > 0 && today > 0 ? 'lit' : ''}`} title={t('Tage in Folge')}>🔥 {p.streak}</span>
            <span className="spill goal-pill" title={t('Heute / Tagesziel')}>🎯 {Math.min(today, p.settings.dailyGoalXp)}/{p.settings.dailyGoalXp}</span>
            <NavLink to="/fortschritt" className="spill" title={t('Gesamt-XP')}>⭐ {p.xp} <small>Lv {lvl}</small></NavLink>
            <NavLink to="/einstellungen" className="spill lvl" title={t('Mein Kurs-Level')}>{level}</NavLink>
          </div>
          <span className="day-bar" title={t('Heute / Tagesziel')}><span className={today >= p.settings.dailyGoalXp ? 'full' : ''} style={{ width: `${Math.min(100, (today / p.settings.dailyGoalXp) * 100)}%` }} /></span>
        </header>
        <main className="content" key={p.settings.uiLang}>{!focus && /[?&]von=pruefung/.test(loc.search) && <p className="small back-exam"><Link to="/pruefungen?auswertung=1">← {t('Zur Auswertung')}</Link></p>}<Suspense fallback={<div className="page-load" aria-label={t('Lädt …')}><i /></div>}><Outlet /></Suspense></main>
        <MicConsent />
      </div>
      <Celebrations />
      <FxLayer />
      <LolaPeek />
      {!p.settings.tourDone && loc.pathname !== '/datenschutz' && <Tour onDone={() => actions.setSettings({ tourDone: true })} />}
    </div>
  );
}
