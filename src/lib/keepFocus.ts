import type { SyntheticEvent } from 'react';

export const isTextField = (el: Element | null) => !!el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && !['button', 'submit', 'checkbox', 'radio', 'range'].includes((el as HTMLInputElement).type)));

/**
 * Für Knöpfe neben Eingabefeldern (Prüfen, Weiter, á é í …): löst die Aktion aus,
 * ohne dem Feld den Fokus zu nehmen – so bleibt die Handytastatur offen.
 */
export function keepFocus(fn: () => void) {
  return {
    onMouseDown: (e: SyntheticEvent) => e.preventDefault(),
    onTouchEnd: (e: SyntheticEvent) => {
      if (!isTextField(document.activeElement)) return;
      e.preventDefault();
      if (!(e.currentTarget as HTMLButtonElement).disabled) fn();
    },
    onClick: fn,
  };
}

const BUTTONISH = 'button,[role=button],summary,a[href],.opt,.chip,label.check,.tw';
/**
 * Global: Solange in einem Textfeld getippt wird, nehmen Knöpfe (Anhören, Tipp, á é í, Grammatik …) dem Feld
 * den Fokus nicht weg – die Handytastatur bleibt offen. Wirkt für Tippen (Touch) und Maus.
 */
export function installKeepKeyboard() {
  let start: { x: number; y: number; t: number; el: HTMLElement | null } | null = null;
  const target = (e: Event) => ((e.target as HTMLElement | null)?.closest?.(BUTTONISH) as HTMLElement | null) ?? null;
  const eligible = (b: HTMLElement | null) => !!b && isTextField(document.activeElement) && !(b as HTMLButtonElement).disabled && !b.hasAttribute('data-blur') && b !== document.activeElement && !b.closest('.cor-box,.side-panel,.sheet,dialog');
  document.addEventListener('mousedown', (e) => { if (eligible(target(e))) e.preventDefault(); }, true);
  document.addEventListener('touchstart', (e) => {
    const b = target(e); const t = e.touches[0];
    start = eligible(b) && t ? { x: t.clientX, y: t.clientY, t: Date.now(), el: b } : null;
  }, { capture: true, passive: true });
  document.addEventListener('touchend', (e) => {
    const s = start; start = null;
    if (!s?.el) return;
    const t = e.changedTouches[0];
    if (!t || Math.hypot(t.clientX - s.x, t.clientY - s.y) > 10 || Date.now() - s.t > 600) return; // Scrollen/langes Drücken: normal weiter
    if (!eligible(target(e))) return;
    e.preventDefault(); e.stopPropagation(); // verhindert Fokuswechsel (und doppeltes Auslösen von keepFocus)
    s.el.click();
  }, true);
}
