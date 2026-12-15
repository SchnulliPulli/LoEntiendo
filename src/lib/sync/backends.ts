import { FILE_NAME } from './format';
import { getConfig, setConfig, type BackendId } from './config';

export interface Backend {
  id: BackendId;
  name: string;
  supported(): boolean;
  /** Nicht-interaktiv: kann ohne Klick synchronisiert werden? */
  ready(): Promise<boolean>;
  /** Interaktiv (Klick nötig): Ordner wählen, anmelden, Berechtigung erteilen. */
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  read(): Promise<string | null>;
  write(text: string): Promise<void>;
}

// ---------- IndexedDB (Ordner-Handle) ----------
const idb = <T,>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> =>
  new Promise((res, rej) => {
    const o = indexedDB.open('loentiendo', 1);
    o.onupgradeneeded = () => o.result.createObjectStore('kv');
    o.onerror = () => rej(o.error);
    o.onsuccess = () => { const r = fn(o.result.transaction('kv', mode).objectStore('kv')); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); };
  });

// ---------- Lokaler Ordner (File System Access API) ----------
type Dir = { name: string; queryPermission(o: object): Promise<string>; requestPermission(o: object): Promise<string>; getFileHandle(n: string, o?: object): Promise<{ getFile(): Promise<File>; createWritable(): Promise<{ write(t: string): Promise<void>; close(): Promise<void> }> }>; getDirectoryHandle(n: string, o?: object): Promise<Dir> };
const OPT = { mode: 'readwrite' };
const dirHandle = () => idb<Dir | undefined>('readonly', (s) => s.get('dir'));
export const folderName = async () => (await dirHandle())?.name ?? null;

const folder: Backend = {
  id: 'folder', name: 'Lokaler Ordner',
  supported: () => 'showDirectoryPicker' in window,
  async ready() { const h = await dirHandle(); return !!h && (await h.queryPermission(OPT)) === 'granted'; },
  async connect() {
    let h = await dirHandle();
    if (!h) {
      h = await (window as unknown as { showDirectoryPicker(o: object): Promise<Dir> }).showDirectoryPicker({ id: 'loentiendo', mode: 'readwrite' });
      await idb('readwrite', (s) => s.put(h, 'dir'));
    }
    if ((await h.queryPermission(OPT)) !== 'granted' && (await h.requestPermission(OPT)) !== 'granted') throw new Error('Zugriff auf den Ordner verweigert');
  },
  async disconnect() { await idb('readwrite', (s) => s.delete('dir')); },
  async read() {
    const h = await dirHandle(); if (!h) throw new Error('Kein Ordner gewählt');
    try { return await (await (await h.getFileHandle(FILE_NAME)).getFile()).text(); } catch (e) { if ((e as Error).name === 'NotFoundError') return null; throw e; }
  },
  async write(text) {
    const h = await dirHandle(); if (!h) throw new Error('Kein Ordner gewählt');
    const put = async (d: Dir, name: string) => { const w = await (await d.getFileHandle(name, { create: true })).createWritable(); await w.write(text); await w.close(); };
    await put(h, FILE_NAME);
    // Tägliche Sicherungskopie im Unterordner „backups“
    try {
      const b = await h.getDirectoryHandle('backups', { create: true });
      const name = `loentiendo-${new Date().toISOString().slice(0, 10)}.json`;
      try { await b.getFileHandle(name); } catch { await put(b, name); }
    } catch { /* optional */ }
  },
};

// ---------- WebDAV (Nextcloud, Synology, QNAP, ownCloud …) ----------
const davUrl = () => getConfig().webdav.url.replace(/\/?$/, '/');
const davHeaders = (): Record<string, string> => { const { user, pass } = getConfig().webdav; return { Authorization: 'Basic ' + btoa(unescape(encodeURIComponent(`${user}:${pass}`))) }; };
const webdav: Backend = {
  id: 'webdav', name: 'NAS / WebDAV',
  supported: () => true,
  async ready() { return !!getConfig().webdav.url; },
  async connect() {
    if (!getConfig().webdav.url) throw new Error('Bitte WebDAV-Adresse eintragen');
    const r = await fetch(davUrl(), { method: 'PROPFIND', headers: { ...davHeaders(), Depth: '0' } }).catch(() => { throw new Error('Server nicht erreichbar (CORS? Adresse?)'); });
    if (r.status === 401) throw new Error('Benutzer oder Passwort falsch');
    if (r.status === 404) { const m = await fetch(davUrl(), { method: 'MKCOL', headers: davHeaders() }); if (!m.ok) throw new Error('Ordner nicht gefunden und nicht anlegbar'); }
  },
  async disconnect() { setConfig({ webdav: { url: '', user: '', pass: '' } }); },
  async read() {
    const r = await fetch(davUrl() + FILE_NAME, { headers: davHeaders(), cache: 'no-store' });
    if (r.status === 404) return null;
    if (!r.ok) throw new Error(`WebDAV ${r.status}`);
    return r.text();
  },
  async write(text) {
    const put = () => fetch(davUrl() + FILE_NAME, { method: 'PUT', headers: { ...davHeaders(), 'Content-Type': 'application/json' }, body: text });
    let r = await put();
    if (r.status === 409 || r.status === 404) { await fetch(davUrl(), { method: 'MKCOL', headers: davHeaders() }); r = await put(); }
    if (!r.ok) throw new Error(`WebDAV ${r.status}`);
  },
};

// ---------- Google Drive (App-Datenordner, nur diese App sieht die Datei) ----------
interface TokenClient { requestAccessToken(o?: { prompt?: string }): void }
declare global { interface Window { google?: { accounts: { oauth2: { initTokenClient(o: { client_id: string; scope: string; callback: (r: { access_token?: string; expires_in?: number; error?: string }) => void; error_callback?: (e: unknown) => void }): TokenClient; revoke(t: string, cb?: () => void): void } } } } }
let token: { v: string; exp: number } | null = (() => { try { const t = JSON.parse(sessionStorage.getItem('loentiendo:gtoken') ?? 'null'); return t && t.exp > Date.now() ? t : null; } catch { return null; } })();
const loadGis = () => new Promise<void>((res, rej) => {
  if (window.google?.accounts) return res();
  const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.onload = () => res(); s.onerror = () => rej(new Error('Google-Anmeldung konnte nicht geladen werden'));
  document.head.appendChild(s);
});
const gtoken = () => { if (!token || token.exp < Date.now() + 60_000) throw new Error('needs-login'); return token.v; };
const gfetch = async (url: string, init: RequestInit = {}) => {
  const r = await fetch(url, { ...init, headers: { ...(init.headers ?? {}), Authorization: `Bearer ${gtoken()}` } });
  if (r.status === 401) { token = null; throw new Error('needs-login'); }
  if (!r.ok) throw new Error(`Google Drive ${r.status}`);
  return r;
};
const findId = async () => {
  const q = encodeURIComponent(`name='${FILE_NAME}'`);
  const j = await (await gfetch(`https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id)`)).json();
  return (j.files?.[0]?.id as string | undefined) ?? null;
};
const gdrive: Backend = {
  id: 'gdrive', name: 'Google Drive',
  supported: () => true,
  async ready() { return !!getConfig().gdriveClientId && !!token && token.exp > Date.now() + 60_000; },
  async connect() {
    const client_id = getConfig().gdriveClientId.trim();
    if (!client_id) throw new Error('Bitte zuerst die OAuth-Client-ID eintragen');
    await loadGis();
    await new Promise<void>((res, rej) => {
      window.google!.accounts.oauth2.initTokenClient({
        client_id, scope: 'https://www.googleapis.com/auth/drive.appdata',
        callback: (r) => {
          if (r.error || !r.access_token) return rej(new Error(r.error ?? 'Anmeldung abgebrochen'));
          token = { v: r.access_token, exp: Date.now() + (r.expires_in ?? 3600) * 1000 };
          sessionStorage.setItem('loentiendo:gtoken', JSON.stringify(token)); res();
        },
        error_callback: () => rej(new Error('Anmeldung abgebrochen')),
      }).requestAccessToken({ prompt: token ? '' : 'consent' });
    });
  },
  async disconnect() { if (token) window.google?.accounts.oauth2.revoke(token.v); token = null; sessionStorage.removeItem('loentiendo:gtoken'); },
  async read() {
    const id = await findId(); if (!id) return null;
    return (await gfetch(`https://www.googleapis.com/drive/v3/files/${id}?alt=media`)).text();
  },
  async write(text) {
    const id = await findId();
    if (id) { await gfetch(`https://www.googleapis.com/upload/drive/v3/files/${id}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: text }); return; }
    const b = 'loentiendo-boundary';
    const body = `--${b}\r\nContent-Type: application/json\r\n\r\n${JSON.stringify({ name: FILE_NAME, parents: ['appDataFolder'] })}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${text}\r\n--${b}--`;
    await gfetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${b}` }, body });
  },
};

export const BACKENDS: Backend[] = [folder, webdav, gdrive];
export const backend = (id: BackendId) => BACKENDS.find((b) => b.id === id)!;
