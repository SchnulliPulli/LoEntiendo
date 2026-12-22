import '../content/vocab/examples';
import { useRef, useState } from 'react';
import { VOCAB } from '../content/vocab';
import { BACKENDS, folderName } from '../lib/sync/backends';
import { getConfig, setConfig, useSyncConfig, useSyncStatus, type BackendId } from '../lib/sync/config';
import { syncAll } from '../lib/sync/engine';
import { mergeStates, parseEnvelope, toEnvelope } from '../lib/sync/format';
import { actions, getState, useProgress } from '../store';
import { locale, tr } from '../lib/i18n';

const download = (name: string, text: string, type = 'application/json') => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
};
const stamp = () => new Date().toISOString().slice(0, 10);
const fmt = (t?: number) => (t ? new Date(t).toLocaleString(locale()) : tr('noch nie'));

const HELP = (): Record<BackendId, string> => ({
  folder: tr('Speichert die Fortschrittsdatei und tägliche Sicherungen in einem Ordner deiner Wahl – auch ein Ordner, der von Google Drive, OneDrive, Dropbox, Nextcloud oder einer NAS-Freigabe synchronisiert wird. Funktioniert in Chrome/Edge am Computer.'),
  webdav: tr('Für Nextcloud, ownCloud, Synology, QNAP & Co. Adresse z. B. https://nas.example.de/remote.php/dav/files/NAME/LoEntiendo/. Der Server muss Zugriffe von dieser Seite erlauben (CORS) und HTTPS verwenden.'),
  gdrive: tr('Legt eine versteckte Datei im privaten App-Datenordner deines Google Drive an (keine anderen Dateien sichtbar). Erfordert eine eigene OAuth-Client-ID (Web-Anwendung, Redirect/Origin = die Adresse dieser App).'),
});

export default function Sync() {
  const p = useProgress();
  const cfg = useSyncConfig();
  const st = useSyncStatus();
  const file = useRef<HTMLInputElement>(null);
  const [fname, setFname] = useState<string | null>(null);
  const [err, setErr] = useState('');

  const connect = async (id: BackendId) => {
    setErr('');
    const b = BACKENDS.find((x) => x.id === id)!;
    try {
      await b.connect();
      if (id === 'folder') setFname(await folderName());
      setConfig({ active: { ...getConfig().active, [id]: true } });
      await syncAll(true, id);
    } catch (e) { setErr(`${b.name}: ${(e as Error).message}`); }
  };
  const off = async (id: BackendId) => {
    await BACKENDS.find((x) => x.id === id)!.disconnect();
    setConfig({ active: { ...cfg.active, [id]: false } });
  };
  if (fname === null) void folderName().then((n) => setFname(n ?? ''));

  const importFile = async (f: File, mode: 'merge' | 'replace') => {
    try {
      const incoming = parseEnvelope(await f.text());
      if (mode === 'replace') actions.replaceAll(incoming); else actions.applyRemote(mergeStates(getState(), incoming));
      alert('Importiert.');
    } catch { alert('Ungültige Datei.'); }
  };
  const mode = useRef<'merge' | 'replace'>('merge');

  const csv = () => {
    const rows = VOCAB.filter((v) => p.cards[v.id]).map((v) => { const c = p.cards[v.id]; return [v.id, v.es, v.de, v.topic, c.interval, c.reps, c.lapses, new Date(c.due).toISOString().slice(0, 10)]; });
    download(`loentiendo-vokabelstatistik-${stamp()}.csv`, ['id;es;de;thema;intervall_tage;wiederholungen;fehler;faellig', ...rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(';'))].join('\n'), 'text/csv');
  };
  const anki = () => {
    const rows = VOCAB.map((v) => [v.es, v.de, `${v.level} ${v.topic}`.replace(/\t/g, ' '), v.example ?? ''].join('\t'));
    download(`loentiendo-anki-${stamp()}.tsv`, rows.join('\n'), 'text/tab-separated-values');
  };

  return (
    <>
      <h1>Datensicherung &amp; Sync</h1>
      <p className="muted">{tr('Dein Fortschritt liegt immer zuerst auf diesem Gerät. Zusätzlich kannst du ihn automatisch in einen Ordner, auf dein NAS oder in Google Drive spiegeln. Mehrere Geräte werden konfliktfrei zusammengeführt (pro Karte gewinnt die jüngste Wiederholung, Bestwerte und XP bleiben erhalten).')}</p>

      <div className="card row">
        <label style={{ flex: 1 }}><input type="checkbox" checked={cfg.auto} onChange={(e) => setConfig({ auto: e.target.checked })} /> {tr('Automatisch synchronisieren')}</label>
        <button className="btn primary" onClick={() => void syncAll(true)}>{tr('Jetzt synchronisieren')}</button>
      </div>
      {err && <p role="alert" style={{ color: 'var(--bad)' }}>{err}</p>}

      {BACKENDS.map((b) => {
        const s = st[b.id];
        const on = cfg.active[b.id];
        return (
          <section key={b.id} className="card">
            <h3>{b.id === 'folder' ? '📁' : b.id === 'webdav' ? '🗄️' : '☁️'} {b.name} {on && <span className="badge">{tr('aktiv')}</span>}</h3>
            <p className="muted">{HELP()[b.id]}</p>
            {!b.supported() && <p className="muted"><b>{tr('Nicht verfügbar')}</b> {tr('in diesem Browser (z. B. iPhone/Safari, Firefox). Nutze stattdessen NAS/Drive oder den Datei-Export unten.')}</p>}
            {b.id === 'folder' && fname && <p>{tr('Ordner:')} <b>{fname}</b></p>}
            {b.id === 'webdav' && (
              <>
                <input className="input" placeholder="https://…/remote.php/dav/files/name/LoEntiendo/" value={cfg.webdav.url} onChange={(e) => setConfig({ webdav: { ...cfg.webdav, url: e.target.value } })} />
                <div className="row">
                  <input className="input" placeholder={tr('Benutzer')} autoComplete="username" value={cfg.webdav.user} onChange={(e) => setConfig({ webdav: { ...cfg.webdav, user: e.target.value } })} />
                  <input className="input" placeholder={tr('App-Passwort')} type="password" autoComplete="current-password" value={cfg.webdav.pass} onChange={(e) => setConfig({ webdav: { ...cfg.webdav, pass: e.target.value } })} />
                </div>
                <p className="muted">{tr('Zugangsdaten bleiben nur auf diesem Gerät. Nutze ein eigenes App-Passwort.')}</p>
              </>
            )}
            {b.id === 'gdrive' && <input className="input" placeholder="OAuth-Client-ID (….apps.googleusercontent.com)" value={cfg.gdriveClientId} onChange={(e) => setConfig({ gdriveClientId: e.target.value.trim() })} />}
            <p className="muted">
              {s.state === 'ok' && '✓ '}{s.state === 'busy' && '… '}{s.state === 'error' && '⚠ '}{s.state === 'needs-login' && '🔑 '}
              {s.msg ?? (s.state === 'ok' ? 'Synchronisiert' : '')} {tr('· Letzter Abgleich:')} {fmt(cfg.lastSync[b.id])}
            </p>
            <div className="row">
              {!on || s.state === 'needs-login'
                ? <button className="btn primary" disabled={!b.supported()} onClick={() => void connect(b.id)}>{on ? tr('Erneut verbinden') : b.id === 'folder' ? tr('Ordner wählen') : tr('Verbinden')}</button>
                : <button className="btn" onClick={() => void syncAll(true, b.id)}>{tr('Abgleichen')}</button>}
              {on && <button className="btn ghost" onClick={() => void off(b.id)}>{tr('Trennen')}</button>}
            </div>
          </section>
        );
      })}

      <h2>{tr('Manuelle Sicherung')}</h2>
      <div className="card row">
        <button className="btn" onClick={() => download(`loentiendo-${stamp()}.json`, JSON.stringify(toEnvelope(getState(), cfg.deviceId), null, 1))}>{tr('Export (JSON)')}</button>
        <button className="btn" onClick={() => { mode.current = 'merge'; file.current?.click(); }}>{tr('Import & zusammenführen')}</button>
        <button className="btn ghost" onClick={() => { mode.current = 'replace'; file.current?.click(); }}>{tr('Import & ersetzen')}</button>
        <input ref={file} hidden type="file" accept="application/json" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void importFile(f, mode.current); }} />
      </div>
      <h2>{tr('Weitere Exporte')}</h2>
      <div className="card row">
        <button className="btn" onClick={csv}>{tr('Vokabelstatistik (CSV)')}</button>
        <button className="btn" onClick={anki}>{tr('Kursvokabeln für Anki (TSV)')}</button>
      </div>
      <p className="muted">{tr('Format: eine JSON-Datei')} <code>loentiendo-progress.json</code> {tr('mit')} <code>{'{app, format, exportedAt, deviceId, data}'}</code> {tr('– identisch in allen Zielen, dadurch austauschbar und lesbar. Gerät-ID:')} {cfg.deviceId.slice(0, 8)}.</p>
    </>
  );
}
