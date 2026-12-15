import { useSyncExternalStore } from 'react';
import { actions, getState } from '../store';

/** Einwilligung vor der ersten Nutzung der (je nach Browser serverbasierten) Spracherkennung. */
let pending: ((ok: boolean) => void) | null = null;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export function requestMic(): Promise<boolean> {
  if (getState().settings.micConsent) return Promise.resolve(true);
  pending?.(false);
  return new Promise((res) => { pending = res; emit(); });
}
export function answerMic(ok: boolean) {
  if (ok) actions.setSettings({ micConsent: true });
  const p = pending; pending = null; emit(); p?.(ok);
}
export const useMicRequest = () => useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => pending !== null);

/** Welcher Anbieter verarbeitet die Spracherkennung in diesem Browser? (Heuristik für den Hinweis) */
export function sttProvider(): string {
  const ua = navigator.userAgent;
  if (/Edg\//.test(ua)) return 'Microsoft (Edge)';
  if (/Chrome\//.test(ua) && !/OPR\//.test(ua)) return 'Google (Chrome)';
  if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) return 'Apple (Safari)';
  return 'den Hersteller deines Browsers';
}
