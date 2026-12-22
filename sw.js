const CACHE = 'moodtrace-static-v11-realcat';
const ASSETS = ['./','./index.html','./manifest.json','./css/style.css','./css/animations.css','./css/kitten.css',
  './lib/three.min.js','./lib/GLTFLoader.js','./assets/animal_cat.glb',
  './js/i18n.js','./js/store.js','./js/catalog.js','./js/cat.js','./js/music.js','./js/games.js','./js/voice.js','./js/app.js',
  './icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if(e.request.method!=='GET') return;
  if(e.request.url.includes('/api/') || e.request.url.includes('volces.com')) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    const copy=resp.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); return resp;
  }).catch(()=>r)));
});
