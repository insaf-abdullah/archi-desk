/* Archi Desk service worker: cache the shell, never the data. */
const CACHE = 'archidesk-v17';
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './app/styles.css', './app/theme.js', './app/fonts-ar.css', './app/fonts-amiri.css', './app/app.js', './app/store.js', './app/db.js', './app/ui.js', './app/forms.js', './app/parts.js',
  './app/model.js', './app/timer.js', './app/demo.js', './app/i18n-ar.js', './app/i18n-ar-titles.js', './app/i18n-ar-more.js',
  './app/views/home.js', './app/views/tasks.js', './app/views/projects.js', './app/views/calendar.js',
  './app/views/focus.js', './app/views/critiques.js', './app/views/skills.js', './app/views/reading.js',
  './app/views/goals.js', './app/views/progress.js', './app/views/misc.js',
  './app/img/t1.jpg', './app/img/t2.jpg', './app/img/t3.jpg', './app/img/t4.jpg',
  './icons/icon.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// bypass the HTTP cache so a deploy reaches the app on the next load
function bust(req) {
  // bypass the HTTP cache so a deploy reaches the app on the next load
  return fetch(req.url, { cache: 'reload', credentials: 'same-origin', mode: 'same-origin' }).then((res) => res);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    bust(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
