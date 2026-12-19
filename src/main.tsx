import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import { startAutoSync } from './lib/sync/engine';
import { installKeepKeyboard } from './lib/keepFocus';

installKeepKeyboard();
startAutoSync();
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  const hadCtrl = !!navigator.serviceWorker.controller;
  let reloading = false;
  const es = () => (document.documentElement.lang || '').startsWith('es') || localStorage.getItem('loentiendo:v1')?.includes('"uiLang":"es"');
  // Neue Version übernommen: kurzer Hinweis, dann einmal neu laden (nicht mitten in einer Übung/einem Spiel)
  const announce = () => {
    const box = document.createElement('div');
    box.className = 'upd-pop'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite');
    box.innerHTML = `<span class="upd-ico" aria-hidden="true">✨</span><span><b>${es() ? 'Nueva versión cargada' : 'Neue Version geladen'}</b><small>${es() ? 'La app se recarga…' : 'Die App lädt kurz neu …'}</small></span>`;
    document.body.appendChild(box);
    window.setTimeout(() => location.reload(), 1600);
  };
  const whenFree = () => {
    if (reloading) return;
    if (document.querySelector('.shell.imm')) { window.setTimeout(whenFree, 2000); return; }
    reloading = true; announce();
  };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtrl) whenFree(); });
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((r) => {
    r.update().catch(() => {});
    // beim Zurückkehren in die App nach einer neuen Version suchen
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') r.update().catch(() => {}); });
  }).catch(() => {}));
}
