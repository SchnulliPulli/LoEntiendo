import { actions, getState, onLocalChange } from '../../store';
import { BACKENDS, folderName, type Backend } from './backends';
import { getConfig, setConfig, setStatus, type BackendId } from './config';
import { mergeStates, parseEnvelope, stable, toEnvelope } from './format';

let running = false;
let again = false;

async function syncOne(b: Backend, interactive: boolean) {
  if (!(await b.ready())) {
    if (!interactive) { setStatus(b.id, { state: 'needs-login', msg: 'Bitte erneut verbinden (Klick nötig)' }); return; }
    await b.connect();
  }
  setStatus(b.id, { state: 'busy' });
  const text = await b.read();
  const local = getState();
  const remote = text ? parseEnvelope(text) : null;
  const merged = remote ? mergeStates(local, remote) : local;
  if (stable(merged) !== stable(local)) actions.applyRemote(merged);
  if (!remote || stable(merged) !== stable(remote)) await b.write(JSON.stringify(toEnvelope(merged, getConfig().deviceId), null, 1));
  setConfig({ lastSync: { ...getConfig().lastSync, [b.id]: Date.now() } });
  setStatus(b.id, { state: 'ok' });
}

/** Gleicht mit allen aktiven Zielen ab. interactive=true darf Dialoge öffnen (nur bei Klick!). */
export async function syncAll(interactive = false, only?: BackendId) {
  if (running) { again = true; return; }
  running = true;
  try {
    for (const b of BACKENDS) {
      if (only ? b.id !== only : !getConfig().active[b.id]) continue;
      try { await syncOne(b, interactive); }
      catch (e) {
        const m = (e as Error).message;
        setStatus(b.id, m === 'needs-login' ? { state: 'needs-login', msg: 'Anmeldung abgelaufen – erneut verbinden' } : { state: 'error', msg: m });
      }
    }
  } finally { running = false; if (again) { again = false; void syncAll(false); } }
}

let timer: ReturnType<typeof setTimeout> | undefined;
export function startAutoSync() {
  const schedule = (ms: number) => { clearTimeout(timer); timer = setTimeout(() => { if (getConfig().auto) void syncAll(false); }, ms); };
  onLocalChange(() => schedule(5000));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') schedule(0); else schedule(500); });
  window.addEventListener('online', () => schedule(1000));
  // Ordner-Zugriff: Chrome verlangt pro Sitzung einmal eine Bestätigung per Klick – beim ersten Tippen automatisch anbieten
  let tried = false;
  const reconnect = async () => {
    if (tried || !getConfig().active.folder) return;
    const b = BACKENDS.find((x) => x.id === 'folder');
    if (!b || !b.supported()) { tried = true; return; }
    if (!(await folderName())) { tried = true; return; }
    tried = true;
    if (!(await b.ready())) void syncAll(true, 'folder');
  };
  document.addEventListener('click', () => { void reconnect(); }, true);
  schedule(1500);
}
