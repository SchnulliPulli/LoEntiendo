/** Kleine Effekte: Partikel, Punkte-Popups, Aufleuchten. Ereignis-basiert, damit jede Seite sie auslösen kann. */
export type FxKind = 'ok' | 'bad' | 'combo' | 'star' | 'win';
export interface FxDetail { kind: FxKind; text?: string; x?: number; y?: number }

let last = { x: 0, y: 0, t: 0 };
if (typeof window !== 'undefined') {
  window.addEventListener('pointerdown', (e) => { last = { x: e.clientX, y: e.clientY, t: Date.now() }; }, { passive: true, capture: true });
}
/** Wo zuletzt getippt wurde (nur wenn frisch), sonst Bildschirmmitte oben */
export const fxOrigin = () => (Date.now() - last.t < 2500 ? { x: last.x, y: last.y } : { x: window.innerWidth / 2, y: window.innerHeight * 0.35 });

export function fx(kind: FxKind, o: { text?: string; x?: number; y?: number } = {}) {
  const at = o.x !== undefined && o.y !== undefined ? { x: o.x, y: o.y } : fxOrigin();
  window.dispatchEvent(new CustomEvent<FxDetail>('fx', { detail: { kind, text: o.text, ...at } }));
}
