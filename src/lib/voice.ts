import { useSyncExternalStore } from 'react';
import type { Settings } from '../types';
import { speak, ttsSupported } from './speech';

/** Sprech-Zustand der Lernpartnerin (für Mundbewegung der 3D-Figur) */
let talking = false;
let wordAt = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
export const isTalking = () => talking;
export const lastWordAt = () => wordAt;
export const useTalking = () => useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => talking);
let fake: ReturnType<typeof setTimeout> | undefined;

/** Lola spricht einen spanischen Satz (Stimme etwas höher, Figur bewegt den Mund). */
export function buddySay(text: string, s: Pick<Settings, 'dialect' | 'ttsRate'>, onEnd?: () => void) {
  clearTimeout(fake);
  const stop = () => { talking = false; emit(); onEnd?.(); };
  talking = true; wordAt = performance.now(); emit();
  if (!ttsSupported()) { fake = setTimeout(stop, Math.min(6000, 400 + text.length * 55)); return; }
  speak(text, { ...s, ttsRate: Math.min(1.05, s.ttsRate + 0.05) }, stop, { pitch: 1.3, onWord: () => { wordAt = performance.now(); } });
  // Sicherheitsnetz, falls onend nicht feuert
  fake = setTimeout(() => talking && stop(), Math.min(15000, 1500 + text.length * 90));
}
export function buddyStop() { clearTimeout(fake); if (ttsSupported()) window.speechSynthesis.cancel(); talking = false; emit(); }
