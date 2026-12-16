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
