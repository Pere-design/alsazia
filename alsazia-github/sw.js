const CACHE='alsazia-455cc11943';
const FILES=[
  './fonts/raleway-italic-latin-ext.woff2',
  './fonts/raleway-italic-latin.woff2',
  './fonts/raleway-normal-latin-ext.woff2',
  './fonts/raleway-normal-latin.woff2',
  './fonts/raleway.css',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './',
  './lib/pdf.min.js',
  './lib/pdf.worker.min.js',
  './logo.png',
  './manifest.webmanifest',
  './spartiti/accordi.pdf',
  './spartiti/canti.pdf',
  './strasburgo.jpg',
  './index.html'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))});
