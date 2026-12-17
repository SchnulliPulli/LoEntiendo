import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface Tok { k: number; t: string }
interface Props { toks: Tok[]; picked: number[]; setPicked: (p: number[]) => void; disabled?: boolean; label?: string }

/** Wörter-Kacheln: antippen ODER ziehen (Drag & Drop). Im Antwortfeld lässt sich die Reihenfolge per Ziehen ändern;
 *  aus dem Wortvorrat kann man Kacheln an eine beliebige Stelle ins Antwortfeld ziehen. */
export function OrderBoard({ toks, picked, setPicked, disabled, label }: Props) {
  const trayRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<{ k: number; x: number; y: number; from: 'tray' | 'bank'; w: number; h: number } | null>(null);
  const g = useRef<{ k: number; sx: number; sy: number; ox: number; oy: number; from: 'tray' | 'bank'; moved: boolean; id: number } | null>(null);
  const text = (k: number) => toks.find((x) => x.k === k)!.t;

  const slot = (px: number, py: number, without: number[]) => {
    const tray = trayRef.current; if (!tray) return -1;
    const r = tray.getBoundingClientRect();
    if (px < r.left - 8 || px > r.right + 8 || py < r.top - 8 || py > r.bottom + 8) return -1;
    const kids = Array.from(tray.querySelectorAll<HTMLElement>('[data-k]')).filter((e) => !without.includes(+e.dataset.k!));
    let idx = kids.length;
    for (let i = 0; i < kids.length; i++) {
      const b = kids[i].getBoundingClientRect();
      const sameRow = py >= b.top - 4 && py <= b.bottom + 4;
      if (py < b.top - 4 || (sameRow && px < b.left + b.width / 2)) { idx = i; break; }
    }
    return idx;
  };

  const down = (e: React.PointerEvent<HTMLButtonElement>, k: number, from: 'tray' | 'bank') => {
    if (disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const b = e.currentTarget.getBoundingClientRect();
    g.current = { k, sx: e.clientX, sy: e.clientY, ox: e.clientX - b.left, oy: e.clientY - b.top, from, moved: false, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
    (e.currentTarget as HTMLElement).dataset.w = String(b.width); (e.currentTarget as HTMLElement).dataset.h = String(b.height);
  };
  const move = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = g.current; if (!s || s.id !== e.pointerId) return;
    if (!s.moved && Math.hypot(e.clientX - s.sx, e.clientY - s.sy) < 8) return;
    s.moved = true;
    const el = e.currentTarget;
    setDrag({ k: s.k, x: e.clientX - s.ox, y: e.clientY - s.oy, from: s.from, w: +(el.dataset.w ?? 0), h: +(el.dataset.h ?? 0) });
    if (s.from === 'tray') { // live umsortieren
      const to = slot(e.clientX, e.clientY, [s.k]);
      if (to >= 0) {
        const rest = picked.filter((x) => x !== s.k);
        const next = [...rest.slice(0, to), s.k, ...rest.slice(to)];
        if (next.join() !== picked.join()) setPicked(next);
      }
    }
  };
  const up = (e: React.PointerEvent<HTMLButtonElement>) => {
    const s = g.current; if (!s || s.id !== e.pointerId) return;
    g.current = null;
    if (!s.moved) { setPicked(s.from === 'tray' ? picked.filter((x) => x !== s.k) : [...picked, s.k]); return; }
    setDrag(null);
    const to = slot(e.clientX, e.clientY, [s.k]);
    if (s.from === 'bank') { if (to >= 0) setPicked([...picked.slice(0, to), s.k, ...picked.slice(to)]); }
    else if (to < 0) setPicked(picked.filter((x) => x !== s.k)); // aus dem Feld gezogen → zurück in den Vorrat
  };
  const cancel = () => { g.current = null; setDrag(null); };

  const chip = (k: number, from: 'tray' | 'bank') => (
    <button key={k} type="button" data-k={k} disabled={disabled}
      className={`chip big drg${drag?.k === k ? ' dragging' : ''}`}
      style={drag?.k === k && from === 'tray' ? { opacity: 0.35 } : undefined}
      onPointerDown={(e) => down(e, k, from)} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(from === 'tray' ? picked.filter((x) => x !== k) : [...picked, k]); } }}
      onClick={(e) => e.preventDefault()}>{text(k)}</button>
  );
  return (
    <>
      <div className="tray" ref={trayRef} aria-label={label}>{picked.map((k) => chip(k, 'tray'))}</div>
      <div className="tray bank">{toks.filter((x) => !picked.includes(x.k)).map((x) => chip(x.k, 'bank'))}</div>
      {drag && createPortal(<div className="chip big drag-ghost" style={{ left: drag.x, top: drag.y, width: drag.w, height: drag.h }}>{text(drag.k)}</div>, document.body)}
    </>
  );
}
