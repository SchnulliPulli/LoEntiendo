import { Link } from 'react-router-dom';
import { locale, tr } from '../lib/i18n';
import { todayKey } from '../lib/xp';
import { useT } from '../store';
import type { ProgressState } from '../types';
import { useChest } from './Chest';

export function questList(p: ProgressState) {
  const t = todayKey(), c = p.dayCount[t] ?? { cards: 0, verbs: 0 };
  return [
    { id: 'xp', icon: '🎯', label: tr('{n} XP sammeln', { n: p.settings.dailyGoalXp }), now: p.dayXp[t] ?? 0, goal: p.settings.dailyGoalXp, to: '/lernpfad' },
    { id: 'cards', icon: '🃏', label: tr('12 Vokabeln wiederholen'), now: c.cards, goal: 12, to: '/vokabeltrainer' },
    { id: 'verbs', icon: '🔁', label: tr('8 Verbformen üben'), now: c.verbs, goal: 8, to: '/verbentrainer' },
  ];
}

export function Quests({ p }: { p: ProgressState }) {
  const t = useT();
  const chest = useChest();
  const qs = questList(p);
  const done = qs.filter((q) => q.now >= q.goal).length;
  const cid = `day-${todayKey()}`;
  const claimed = !!p.chests[cid];
  return (
    <div className="card quests">
      <div className="card-head"><h3>{t('Tagesaufgaben')}</h3><span className="pill">{done}/{qs.length}</span></div>
      {qs.map((q) => {
        const ok = q.now >= q.goal;
        return (
          <Link key={q.id} to={q.to} className={`quest ${ok ? 'done' : ''}`}>
            <span className="q-ico">{ok ? '✅' : q.icon}</span>
            <span className="q-body"><span>{q.label}</span>
              <span className="meter"><span style={{ width: `${Math.min(100, (q.now / q.goal) * 100)}%` }} /></span></span>
            <span className="q-num">{Math.min(q.now, q.goal)}/{q.goal}</span>
          </Link>
        );
      })}
      <button type="button" className={`day-chest ${done === qs.length && !claimed ? 'ready' : ''} ${claimed ? 'claimed' : ''}`} disabled={done < qs.length || claimed}
        onClick={() => chest.show(cid, 'small', t('Tagestruhe'))}>
        <span className="dc-ico">{claimed ? '🪙' : '🎁'}</span>
        <span>{claimed ? t('Tagestruhe geöffnet – morgen gibt es eine neue!') : done === qs.length ? t('Alle Aufgaben erledigt – öffne deine Tagestruhe!') : t('Erledige alle Aufgaben für die Tagestruhe')}</span>
      </button>
      {chest.el}
    </div>
  );
}

export function WeekStrip({ p }: { p: ProgressState }) {
  const today = new Date();
  const t = useT();
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(today); d.setDate(today.getDate() - (6 - i)); return d; });
  return (
    <div className="week" aria-label={t('Letzte 7 Tage')}>
      {days.map((d) => {
        const k = todayKey(d), xp = p.dayXp[k] ?? 0, on = xp > 0, goal = xp >= p.settings.dailyGoalXp;
        return (
          <div key={k} className={`wd ${on ? 'on' : ''} ${goal ? 'goal' : ''} ${k === todayKey() ? 'today' : ''}`}>
            <span className="wd-dot">{goal ? '🔥' : on ? '✓' : ''}</span>
            <small>{d.toLocaleDateString(locale(), { weekday: 'short' }).slice(0, 2)}</small>
          </div>
        );
      })}
    </div>
  );
}
