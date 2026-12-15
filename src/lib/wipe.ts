/** Löscht alle lokal gespeicherten Daten dieser App (Fortschritt, Sync-Einstellungen, Ordnerzugriff, Offline-Cache). */
export async function wipeAll() {
  try { Object.keys(localStorage).filter((k) => k.startsWith('loentiendo')).forEach((k) => localStorage.removeItem(k)); } catch { /* */ }
  try { await new Promise<void>((res) => { const r = indexedDB.deleteDatabase('loentiendo'); r.onsuccess = r.onerror = r.onblocked = () => res(); }); } catch { /* */ }
  try { if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith('loentiendo')) await caches.delete(k); } catch { /* */ }
  try { window.speechSynthesis?.cancel(); } catch { /* */ }
}
