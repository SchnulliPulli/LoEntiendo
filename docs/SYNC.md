# Datenspeicherung & Sync

**Format** (`loentiendo-progress.json`): `{ app: "loentiendo", format: 2, exportedAt, deviceId, data: ProgressState }`.
Alte v1-Exporte werden beim Import automatisch migriert (`migrate()` in `src/store`).

**Speicherorte** (`src/lib/sync/backends.ts`), alle mit demselben Format:
- Lokal: `localStorage` (immer, offline).
- Ordner: File System Access API (Chrome/Edge am PC). Ordner-Handle in IndexedDB, plus tägliche Kopie in `backups/`. Ein Ordner, der von Google Drive/OneDrive/Dropbox/Nextcloud synchronisiert wird, ergibt Cloud-Sync ohne Konto.
- NAS/WebDAV: Nextcloud, Synology, QNAP … (Server braucht HTTPS + CORS).
- Google Drive: App-Datenordner (`drive.appdata`), eigene OAuth-Client-ID (Web-Anwendung) in der App eintragen.

**Zusammenführen** (`mergeStates` in `format.ts`): Karten → jüngste Wiederholung gewinnt; Bestwerte/XP → Maximum; Schreibtexte → Vereinigung nach ID; Einstellungen → neuerer Stand. Kommutativ und idempotent (Tests in `format.test.ts`).

**Ablauf** (`engine.ts`): lesen → mergen → lokal übernehmen → zurückschreiben. Automatisch 5 s nach Änderung, beim Wechsel in den Hintergrund, beim Zurückkehren und beim Start.
