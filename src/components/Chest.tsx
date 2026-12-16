import { useState } from 'react';
import { sfx } from '../lib/sfx';
import { actions, useT } from '../store';

interface Open { id: string; size: 'small' | 'big'; title: string }

/** Schatztruhe: wackelt, springt auf, zeigt die Belohnung. */
export function useChest() {
  const [open, setOpen] = useState<Open | null>(null);
  const [res, setRes] = useState<{ xp: number; freeze: boolean } | null>(null);
  const t = useT();
  const show = (id: string, size: Open['size'], title: string) => { setRes(null); setOpen({ id, size, title }); };
  const tap = () => {
    if (!open || res) return;
    const r = actions.claimChest(open.id, open.size);
    if (r) { setRes(r); sfx('finish'); } else setOpen(null);
  };
  const el = open && (
    <div className="modal-scrim chest-scrim" onClick={() => res && setOpen(null)}>
      <div className="chest-box" onClick={(e) => e.stopPropagation()}>
        <p className="eyebrow">{open.title}</p>
        <button type="button" className={`chest ${res ? 'opened' : 'wiggle'} ${open.size}`} onClick={tap} aria-label={t('Truhe öffnen!')}>
          <span className="chest-lid">{res ? '✨' : ''}</span><span className="chest-ico">{res ? '🪙' : '🎁'}</span>
        </button>
        {!res ? <p className="muted">{t('Tippe auf die Truhe!')}</p> : (
          <div className="chest-prize">
            <b>+{res.xp} XP</b>
            {res.freeze && <b>+1 🧊 {t('Streak-Schutz')}</b>}
            <button type="button" className="btn primary" onClick={() => setOpen(null)}>{t('Super!')}</button>
          </div>
        )}
        {res && <div className="chest-confetti" aria-hidden>{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ ['--i' as string]: i }} />)}</div>}
      </div>
    </div>
  );
  return { show, el };
}
