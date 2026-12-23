import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { tr } from '../lib/i18n';
import type { Look } from '../lib/wordlook';
import { SpeakButton } from './SpeakButton';

const WORD = /([A-Za-zÀ-ÖØ-öø-ÿ]+(?:[-'][A-Za-zÀ-ÖØ-öø-ÿ]+)*)/;

/**
 * Spanischer Text, dessen Wörter man antippen kann: zeigt sofort Übersetzung, Grundform und Zeit.
 * Nur für Texte außerhalb von Aufgaben (Lola, Lesen, Beispielsätze). `*wort*` wird fett gesetzt, `gloss` = eigenes Glossar.
 */
export function TapText({ text, gloss, onOpenChange }: { text: string; gloss?: Record<string, string>; onOpenChange?: (open: boolean) => void }) {
  const [at, setAt] = useState<{ el: HTMLElement; i: number } | null>(null);
  const ref = useRef<HTMLSpanElement>(null);
  // Glossarwörter markieren, auch mehrteilige („diente de león“)
  const marked = new Set<number>();
  if (gloss) {
    const all = text.split('*').flatMap((seg) => seg.split(WORD).filter((_, k) => k % 2)).map((x) => x.toLowerCase());
    for (const g of Object.keys(gloss)) { const gw = g.toLowerCase().split(' '); all.forEach((_, i) => { if (gw.every((x, j) => all[i + j] === x)) gw.forEach((_x, j) => marked.add(i + j)); }); }
  }
  const words: string[] = [];
  const parts = text.split('*').map((seg, s) => {
    const nodes = seg.split(WORD).map((t, k) => {
      if (k % 2 === 0) return t;
      const i = words.push(t) - 1;
      return <span key={k} className={`tw ${at?.i === i ? 'on' : ''} ${marked.has(i) ? 'gl' : ''}`} data-i={i} tabIndex={i === 0 ? 0 : -1}>{t}</span>;
    });
    return s % 2 ? <b key={s}>{nodes}</b> : <span key={s}>{nodes}</span>;
  });
  const change = (v: typeof at) => { if (!!v !== !!at) onOpenChange?.(!!v); setAt(v); };
  useEffect(() => setAt(null), [text]);

  const wordOf = (e: { target: EventTarget }) => (e.target as HTMLElement).closest<HTMLElement>('.tw');
  const open = (el: HTMLElement) => { const i = Number(el.dataset.i); change(at?.i === i ? null : { el, i }); };
  const onClick = (e: MouseEvent) => {
    const el = wordOf(e);
    if (!el || window.getSelection()?.toString()) return;
    e.stopPropagation(); open(el);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const el = wordOf(e);
    if (!el) return;
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (step) { e.preventDefault(); ref.current?.querySelector<HTMLElement>(`[data-i="${Number(el.dataset.i) + step}"]`)?.focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); open(el); }
  };
  return (
    <>
      <span ref={ref} className="taptext" lang="es" onClick={onClick} onKeyDown={onKeyDown}>{parts}</span>
      {at && <WordPop key={at.i} el={at.el} words={words} i={at.i} gloss={gloss} onClose={() => change(null)} />}
    </>
  );
}

function WordPop({ el, words, i, gloss, onClose }: { el: HTMLElement; words: string[]; i: number; gloss?: Record<string, string>; onClose: () => void }) {
  const [look, setLook] = useState<Look | 'error' | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const close = useRef(onClose); close.current = onClose;

  useEffect(() => {
    let live = true;
    import('../lib/wordlook').then((m) => { const l = m.lookWord(words, i, gloss); if (live) setLook(l); }).catch(() => { if (live) setLook('error'); });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  // über dem Wort, sonst darunter; folgt beim Scrollen und bleibt im Bild
  useLayoutEffect(() => {
    const place = () => {
      const b = box.current;
      if (!b) return;
      const r = el.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight, vw = document.documentElement.clientWidth;
      if (!el.isConnected || r.bottom < 0 || r.top > window.innerHeight) { close.current(); return; }
      const above = r.top - h - 8;
      b.style.left = `${Math.max(8, Math.min(vw - w - 8, r.left + r.width / 2 - w / 2))}px`;
      b.style.top = `${above >= 8 ? above : Math.min(window.innerHeight - h - 8, r.bottom + 8)}px`;
    };
    place();
    window.addEventListener('scroll', place, true); window.addEventListener('resize', place);
    return () => { window.removeEventListener('scroll', place, true); window.removeEventListener('resize', place); };
  }, [el, look]);

  useEffect(() => {
    const down = (e: PointerEvent) => { const t = e.target as Node; if (!box.current?.contains(t) && !el.parentElement?.closest('.taptext')?.contains(t)) close.current(); };
    const key = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); close.current(); } };
    document.addEventListener('pointerdown', down); document.addEventListener('keydown', key, true);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key, true); };
  }, [el]);

  const w = words[i];
  const l = look && look !== 'error' ? look : null;
  return createPortal(
    <div ref={box} className="tw-pop" role="status" onClick={(e) => e.stopPropagation()}>
      <div className="tw-head"><b lang="es">{w}</b><SpeakButton text={w} /><button type="button" className="icon-btn" onClick={onClose} aria-label={tr('Schließen')}>✕</button></div>
      {!look && <p className="muted">…</p>}
      {look === 'error' && <p className="muted">{tr('Gerade nicht verfügbar – bitte einmal mit Internet öffnen.')}</p>}
      {l?.phrase && <p className="tw-phrase"><b>{l.phrase.de}</b><small><i lang="es">{l.phrase.es}</i> · {tr('feste Wendung')}</small></p>}
      {l?.items.map((x) => (
        <p key={x.es + x.de}>{x.de && <b>{x.de}</b>}<small>{x.de ? <><i lang="es">{x.es}</i>{x.info && ` · ${x.info}`}</> : tr('Eigenname')}</small></p>
      ))}
      {l && !l.items.length && !l.phrase && <p className="muted">{tr('Dazu habe ich leider keine Übersetzung.')}</p>}
    </div>, document.body);
}
