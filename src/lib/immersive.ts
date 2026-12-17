/**
 * Fokus-Modus für Spiele & Training: Navigation weg, eigener Hintergrund, optional echtes Vollbild.
 * Mehrere Komponenten dürfen ihn gleichzeitig anfordern (Zähler).
 */
import { useEffect, useSyncExternalStore } from 'react';
import { useProgress } from '../store';

export type ImmTheme = 'grammar' | 'vocab' | 'verbs' | 'game' | 'listen' | 'read' | 'speak' | 'general';
interface St { n: number; theme: ImmTheme }
let st: St = { n: 0, theme: 'general' };
const subs = new Set<() => void>();
const set = (s: St) => { st = s; subs.forEach((f) => f()); };
export const useImmersiveState = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => st);

export const fsSupported = () => !!document.fullscreenEnabled && !!document.documentElement.requestFullscreen;
export const isFullscreen = () => !!document.fullscreenElement;
export const toggleFullscreen = () => {
  if (isFullscreen()) void document.exitFullscreen().catch(() => undefined);
  else if (fsSupported()) void document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => undefined);
};

let enteredFs = false;
/** Fokus-Modus solange die Komponente sichtbar ist (und `on` wahr). */
export function useImmersive(theme: ImmTheme, on = true) {
  const fs = useProgress().settings.fullscreen !== false;
  useEffect(() => {
    if (!on) return;
    set({ n: st.n + 1, theme });
    // Echtes Vollbild nur auf Touch-Geräten (am Computer per ⛶-Knopf) und nur, wo der Browser es erlaubt
    if (fs && matchMedia('(pointer: coarse)').matches && fsSupported() && !isFullscreen()) {
      document.documentElement.requestFullscreen({ navigationUI: 'hide' }).then(() => { enteredFs = true; }).catch(() => undefined);
    }
    return () => {
      set({ n: Math.max(0, st.n - 1), theme: st.theme });
      if (st.n === 0 && enteredFs && isFullscreen()) { enteredFs = false; void document.exitFullscreen().catch(() => undefined); }
    };
  }, [on, theme, fs]);
}
