import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BuddyBubble, JokeBubble } from '../components/Buddy';
import { buddyLine, greetLine } from '../lib/buddy';
import { Quests, WeekStrip } from '../components/Quests';
import { Ring } from '../components/Ring';
import { MiniRoad } from '../components/RoadMap';
import { StorageNote } from '../components/StorageNote';
import { tr } from '../lib/i18n';
import { gameOfDay } from '../games';
import { isDue } from '../lib/srs';
import { nextUp } from '../lib/nextUp';
import { levelFromXp, todayKey } from '../lib/xp';
import { actions, useLevel, useProgress, useT } from '../store';
import { LEVELS, LEVEL_INFO } from '../types';

function greeting() {
  const h = new Date().getHours();
  return h < 6 ? tr('Noch wach?') : h < 12 ? '¡Buenos días!' : h < 19 ? '¡Buenas tardes!' : '¡Buenas noches!';
}

export default function Dashboard() {
  const p = useProgress();
  const t = useT();
  const level = useLevel();
  const hasLevel = !!p.settings.courseLevel;
  const due = Object.values(p.cards).filter(isDue).length;
  const today = p.dayXp[todayKey()] ?? 0;
  const goalPct = today / p.settings.dailyGoalXp;
  const { lvl, into, span } = levelFromXp(p.xp);
  const nx = nextUp(p);
  const atRisk = p.streak > 0 && today === 0;
  const game = gameOfDay();
  const playful = p.settings.style === 'playful';
  const [n, setN] = useState(0);
  const [joking, setJoking] = useState(false);
  const line = useMemo(() => (n > 0 ? buddyLine('facts') : goalPct >= 1 ? buddyLine('goal') : atRisk ? buddyLine('risk') : greetLine(p.settings.learnerName)), [n, goalPct >= 1, atRisk]);
  const openMistakes = Object.values(p.mistakes).filter((m) => !m.healed).length;
  const quick = [
    { to: '/vokabeltrainer', icon: '🃏', label: t('Vokabeln'), sub: due ? t('{n} fällig', { n: due }) : t('alles erledigt'), hot: due > 0 },
    { to: `/spiele/${game.id}`, icon: game.icon, label: game.title, sub: t('Spiel des Tages') },
    { to: '/verbentrainer', icon: '🔁', label: t('Verben'), sub: t('Konjugation') },
    openMistakes > 0
      ? { to: '/fehler', icon: '🩹', label: t('Fehlertraining'), sub: t('{n} offen', { n: openMistakes }), hot: true }
      : { to: '/mix', icon: '🎲', label: t('Zufallstraining'), sub: t('Endlos aus allen Pools') },
  ];
  return (
    <>
      <div className="page-head">
        <h1 className="greet">{playful ? greeting() : t('Übersicht')}</h1>
        <Link className="chip level-chip" to="/einstellungen" title={t('Mein Kurs-Niveau')}>{p.settings.courseName || `${t('Kurs')} ${level}`}{p.settings.courseUnit ? ` · ${t('E')}${p.settings.courseUnit}` : ''}</Link>
      </div>

      {playful && (joking ? <JokeBubble onClose={() => setJoking(false)} /> : <BuddyBubble line={line} mood={atRisk ? 'think' : n > 0 ? 'wow' : 'happy'} size={118}><button type="button" className="b-btn" onClick={() => setN(n + 1)}>💡 {t('Noch was?')}</button>{p.settings.jokes !== 'off' && <button type="button" className="b-btn" onClick={() => setJoking(true)}>😂 {t('Witz')}</button>}<Link className="b-btn" to="/lernpartner">💬 {t('Gespräch')}</Link></BuddyBubble>)}

      {!hasLevel ? (
        <div className="card hero">
          <h2>{t('In welchem Spanischkurs bist du?')}</h2>
          <p>{t('Wähle dein Kurs-Niveau – die App zeigt dir dann passende Inhalte.')}</p>
          <div className="tabs lvlpick">{LEVELS.map((l) => <button key={l} onClick={() => actions.setSettings({ courseLevel: l })}>{l}</button>)}</div>
          <p><Link className="hero-link" to="/einstufung">{t('Unsicher? Einstufungstest →')}</Link></p>
        </div>
      ) : (
        <Link to={nx.to} className="card hero cta">
          <span className="cta-ico">{nx.icon}</span>
          <span className="cta-body"><small>{atRisk ? t('🔥 Rette deine {n}-Tage-Serie', { n: p.streak }) : t('Weiter lernen')}</small><b>{t(nx.title)}</b><small>{t(nx.sub)}</small></span>
          <span className="cta-go">▶</span>
        </Link>
      )}

      <div className="card statstrip">
        <div className="ss goal"><Ring pct={goalPct} size={54}><b>{Math.min(100, Math.round(goalPct * 100))}%</b></Ring><span><b>{today}/{p.settings.dailyGoalXp}</b><small>{t('XP heute')}</small></span></div>
        <div className="ss"><span className="ss-big">🔥 {p.streak}</span><small>{t('Serie')}{p.freezes > 0 ? ` · 🧊${p.freezes}` : ''}</small></div>
        <div className="ss"><span className="ss-big">🃏 {due}</span><small>{t('fällig')}</small></div>
        <div className="ss"><span className="ss-big">Lv {lvl}</span><div className="meter"><span style={{ width: `${(into / span) * 100}%` }} /></div></div>
        <div className="ss-week"><WeekStrip p={p} /></div>
      </div>

      {hasLevel && <MiniRoad />}

      <div className="quick">
        {quick.map((q) => (
          <Link key={q.to} to={q.to} className="hub-tile">
            <span className="ht-ico">{q.icon}</span>
            <span className="ht-body"><b>{q.label}</b><small className={q.hot ? 'hot' : ''}>{q.sub}</small></span>
          </Link>
        ))}
      </div>

      <Quests p={p} />
      <StorageNote xp={p.xp} />
      {hasLevel && <p className="muted small center">{level} · {t(LEVEL_INFO[level].name)} – {t(LEVEL_INFO[level].desc)}</p>}
    </>
  );
}
