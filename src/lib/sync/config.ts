import { useSyncExternalStore } from 'react';

export type BackendId = 'folder' | 'webdav' | 'gdrive';
export interface SyncConfig {
  deviceId: string;
  auto: boolean;
  active: Record<BackendId, boolean>;
  webdav: { url: string; user: string; pass: string };
  gdriveClientId: string;
  lastSync: Partial<Record<BackendId, number>>;
}
const KEY = 'loentiendo:sync';
const def = (): SyncConfig => ({ deviceId: crypto.randomUUID(), auto: true, active: { folder: false, webdav: false, gdrive: false }, webdav: { url: '', user: '', pass: '' }, gdriveClientId: '', lastSync: {} });
let cfg: SyncConfig = (() => { try { return { ...def(), ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { return def(); } })();
const subs = new Set<() => void>();
export const getConfig = () => cfg;
export function setConfig(p: Partial<SyncConfig>) {
  cfg = { ...cfg, ...p };
  try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch { /* */ }
  subs.forEach((f) => f());
}
export const useSyncConfig = () => useSyncExternalStore((cb) => (subs.add(cb), () => subs.delete(cb)), () => cfg);

/** Laufzeitstatus pro Backend (nicht gespeichert) */
export type Status = { state: 'idle' | 'busy' | 'ok' | 'error' | 'needs-login'; msg?: string };
let status: Record<BackendId, Status> = { folder: { state: 'idle' }, webdav: { state: 'idle' }, gdrive: { state: 'idle' } };
const ssubs = new Set<() => void>();
export const setStatus = (id: BackendId, s: Status) => { status = { ...status, [id]: s }; ssubs.forEach((f) => f()); };
export const useSyncStatus = () => useSyncExternalStore((cb) => (ssubs.add(cb), () => ssubs.delete(cb)), () => status);
