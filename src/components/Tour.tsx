import { useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { actions, useProgress, useT } from '../store';
import { LEVELS, type Level } from '../types';
import { Buddy } from './Buddy';
import { STEPS } from './tourSteps';

const visible = (el: Element | null): el is HTMLElement => !!el && (el as HTMLElement).offsetParent !== null && el.getBoundingClientRect().width > 0;

export function Tour({ onDone }: { onDone: () => void }) {
  const t = useT();
  const p = useProgress();
  const nav = useNavigate();
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const step = STEPS[i];
  const last = i === STEPS.length - 1;

  const measure = useCallback(() => {
    const el = (step.sel ?? []).map((s) => document.querySelector(s)).find(visible) ?? null;
    setRect(el ? el.getBoundingClientRect() : null);
  }, [step]);
  useLayoutEffect(() => {
    const el = (step.sel ?? []).map((s) => document.querySelector(s)).find(visible);
    const r = el?.getBoundingClientRect();
    if (el && r && (r.top < 0 || r.bottom > window.innerHeight)) el.scrollIntoView({ block: 'center' });
    measure();
  }, [measure, step]);
  useEffect(() => {
    window.addEventListener('resize', measure); window.addEventListener('scroll', measure, true);
    return () => { window.removeEventListener('resize', measure); window.removeEventListener('scroll', measure, true); };
  }, [measure]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onDone(); if (e.key === 'ArrowRight' && !last) setI(i + 1); if (e.key === 'ArrowLeft' && i > 0) setI(i - 1); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [i, last, onDone]);

  const pad = 6;
  const W = Math.min(360, window.innerWidth - 24);
  let style: React.CSSProperties = {};
  if (rect) {
    const below = rect.top + rect.height / 2 < window.innerHeight / 2;
    const left = Math.max(12, Math.min(window.innerWidth - W - 12, rect.left + rect.width / 2 - W / 2));
    style = below ? { top: rect.bottom + pad + 12, left, width: W } : { bottom: window.innerHeight - rect.top + pad + 12, left, width: W };
  }

  let extra: ReactNode = null;
  if (step.extra === 'lang') extra = (
    <div className="seg tour-seg">
      <button type="button" className={p.settings.uiLang === 'de' ? 'on' : ''} onClick={() => actions.setSettings({ uiLang: 'de' })}>🇩🇪 Deutsch</button>
      <button type="button" className={p.settings.uiLang === 'es' ? 'on' : ''} onClick={() => actions.setSettings({ uiLang: 'es' })}>🇪🇸 Español</button>
    </div>
  );
  if (step.extra === 'level') extra = (
    <>
      <div className="tour-levels">
        {LEVELS.map((l: Level) => <button type="button" key={l} className={`chip ${p.settings.courseLevel === l ? 'on' : ''}`} onClick={() => actions.setSettings({ courseLevel: l, courseUnit: p.settings.courseLevel === l ? p.settings.courseUnit : null })}>{l}</button>)}
      </div>
      <button type="button" className="linkish" onClick={() => { onDone(); nav('/einstufung'); }}>{t('Weiß ich nicht – Einstufungstest machen')}</button>
    </>
  );
  if (step.extra === 'storage') extra = (
    <div className="tour-store">
      <ul>
        <li>{t('Browserdaten löschen, privates Fenster oder Speicherplatz-Aufräumen durch den Browser → Fortschritt weg.')}</li>
        <li>{t('Handy und Laptop sehen nicht automatisch denselben Stand.')}</li>
        <li>{t('Lösung: unter „Sync & Backup“ einen Ordner, Nextcloud/NAS oder Google Drive verbinden – oder regelmäßig exportieren.')}</li>
      </ul>
    </div>
  );

  const finish = (to?: string) => {
    void navigator.storage?.persist?.().catch(() => undefined);
    onDone();
    window.scrollTo(0, 0);
    if (to) nav(to);
  };

  return (
    <div className="tour" role="dialog" aria-modal="true" aria-label={t('App-Tour')}>
      {rect ? <div className="tour-hole" style={{ top: rect.top - pad, left: rect.left - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }} /> : <div className="tour-dim" />}
      <div className={`tour-card ${rect ? '' : 'center'}`} style={style} key={i}>
        {!rect && <div className="tour-lola"><Buddy mood={step.mood ?? 'happy'} size={86} /></div>}
        <p className="tour-count">{i + 1} / {STEPS.length}</p>
        <h3>{t(step.title)}</h3>
        <p>{t(step.body)}</p>
        {extra}
        <div className="tour-dots" aria-hidden>{STEPS.map((_, k) => <i key={k} className={k === i ? 'on' : k < i ? 'done' : ''} />)}</div>
        <div className="tour-actions">
          {!last && <button type="button" className="btn ghost small" onClick={() => finish()}>{t('Überspringen')}</button>}
          {i > 0 && <button type="button" className="btn small" onClick={() => setI(i - 1)}>←</button>}
          {last ? (
            <>
              <button type="button" className="btn small" onClick={() => finish()}>{t('Später')}</button>
              <button type="button" className="btn primary small" onClick={() => finish('/sync')}>💾 {t('Sync einrichten')}</button>
            </>
          ) : <button type="button" className="btn primary small" onClick={() => setI(i + 1)}>{t('Weiter')} →</button>}
        </div>
      </div>
    </div>
  );
}
