// Offline-Cache. HTML immer zuerst aus dem Netz (damit nach einem Update nie eine alte/kaputte Seite hängen bleibt),
// gehashte Dateien (assets/…) aus dem Cache, Rest stale-while-revalidate.
const CACHE = 'loentiendo-v100';
const SHELL = ['./', './manifest.webmanifest', './favicon.svg', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {})); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });

/** Nur gebaute Seiten cachen – nie den unfertigen Quellcode (verweist auf /src/main.tsx) */
async function goodHtml(res) {
  if (!res || !res.ok) return false;
  const t = await res.clone().text();
  return !t.includes('/src/main.tsx');
}

self.addEventListener('fetch', (e) => {
  const r = e.request;
  const url = new URL(r.url);
  if (r.method !== 'GET' || url.origin !== location.origin) return;

  // Seitenaufrufe: Netzwerk zuerst (max. 4 s), sonst Cache
  if (r.mode === 'navigate' || r.destination === 'document') {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      try {
        const res = await Promise.race([fetch(r, { cache: 'no-store' }), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))]);
        if (await goodHtml(res)) { c.put('./', res.clone()); return res; }
        return (await c.match('./')) || res;
      } catch {
        return (await c.match('./')) || fetch(r);
      }
    })());
    return;
  }

  // Gehashte Build-Dateien ändern sich nie → Cache zuerst
  if (url.pathname.includes('/assets/')) {
    e.respondWith(caches.open(CACHE).then(async (c) => {
      const hit = await c.match(r);
      if (hit) return hit;
      const res = await fetch(r);
      if (res.ok) c.put(r, res.clone());
      return res;
    }));
    return;
  }

  // Rest (Icons, Manifest): stale-while-revalidate
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(r);
    const net = fetch(r).then((res) => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
