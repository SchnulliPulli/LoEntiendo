import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSyncConfig } from '../lib/sync/config';
import { useT } from '../store';

const KEY = 'loentiendo:storenote';
const SNOOZE = 14 * 864e5;

/** Erinnert daran, dass der Fortschritt ohne Sync/Backup nur im Browser liegt. */
export function StorageNote({ xp }: { xp: number }) {
  const t = useT();
  const cfg = useSyncConfig();
  const [hidden, setHidden] = useState(() => Date.now() - Number(localStorage.getItem(KEY) ?? 0) < SNOOZE);
  const synced = Object.values(cfg.active).some(Boolean);
  if (synced || hidden || xp < 30) return null;
  return (
    <div className="card store-note" role="note">
      <span aria-hidden>💾</span>
      <p>{t('Dein Fortschritt liegt bisher nur in diesem Browser. Richte ein Backup ein, damit nichts verloren geht.')}</p>
      <div className="row">
        <Link className="btn small primary" to="/sync">{t('Einrichten')}</Link>
        <button type="button" className="btn small ghost" aria-label={t('Später erinnern')} onClick={() => { localStorage.setItem(KEY, String(Date.now())); setHidden(true); }}>✕</button>
      </div>
    </div>
  );
}
