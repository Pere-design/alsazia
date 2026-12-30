/* =============================================================================
  sw.js - FA FUNZIONARE IL SITO SENZA INTERNET
  Deve restare un file separato, accanto a index.html: i browser non accettano
  questo codice scritto dentro la pagina.

  QUANDO MODIFICARLO
  - Se cambi index.html: non serve toccare nulla, si aggiorna da solo.
  - Se sostituisci icone, manifest o file pdf: aumenta il numero di VERSIONE.
  - Gli spartiti NON vanno elencati qui, ma nella SEZIONE 7 di index.html.
============================================================================= */

/* --- 1. IMPOSTAZIONI --- */
const VERSIONE = 1;
const CACHE_APP = 'alsazia-app-v' + VERSIONE;
const FILE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'pdf.min.js', 'pdf.worker.min.js'];

/* --- 2. PRIMA VISITA: scarica tutto nella cache --- */
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_APP)
    .then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

/* --- 3. NUOVA VERSIONE: elimina le cache vecchie, ma non gli spartiti --- */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(nomi => Promise.all(nomi.filter(n => n.startsWith('alsazia-app-') && n !== CACHE_APP).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

/* --- 4. OGNI RICHIESTA ---
   Pagina: prima internet (per avere le modifiche), dopo 4 secondi la copia salvata.
   Altri file: prima la copia salvata, poi internet. */
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const home = new URL('./', self.registration.scope).pathname;
  if (e.request.mode === 'navigate' && (url.pathname === home || url.pathname === home + 'index.html')) e.respondWith(pagina(e));
  else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

async function pagina(e) {
  const cache = await caches.open(CACHE_APP), copia = await cache.match('index.html');
  const rete = fetch(e.request, { cache: 'no-cache' }).then(async r => {
    if (r.ok && !r.redirected) await cache.put('index.html', r.clone());
    return r.ok ? r : copia || r;
  });
  if (!copia) return rete;
  e.waitUntil(rete.catch(() => {}));
  return Promise.race([rete.catch(() => copia), new Promise(ok => setTimeout(() => ok(copia), 4000))]);
}
