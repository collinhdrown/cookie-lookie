// Lets Cookie Lookie open from the home screen with no internet.
// The page and every recipe are saved on the first visit. Photos are saved as they are seen.
// Each time the app opens it looks for a newer page and newer recipes, and shows them the next time it opens,
// so there is nothing to change in this file when you edit a recipe.
const SHELL = 'cookie-lookie-shell-2', PHOTOS = 'cookie-lookie-photos-1';
const FILES = [
  './',
  'recipes.json',
  'manifest.webmanifest',
  'fonts/fonts.css',
  'fonts/baloo-2-latin-700-normal.woff2',
  'fonts/baloo-2-latin-800-normal.woff2',
  'fonts/baloo-2-latin-ext-700-normal.woff2',
  'fonts/baloo-2-latin-ext-800-normal.woff2',
  'fonts/figtree-latin-400-normal.woff2',
  'fonts/figtree-latin-700-normal.woff2',
  'fonts/figtree-latin-ext-400-normal.woff2',
  'fonts/figtree-latin-ext-700-normal.woff2',
  'fonts/pacifico-latin-400-normal.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png'
];

// Save a set of files together, or none of them, so the page and the recipes always match.
async function save(files, cache) {
  const got = await Promise.all(files.map(f => fetch(f, { cache })));
  if (got.some(r => !r.ok)) throw new Error('A file did not load');
  const box = await caches.open(SHELL);
  await Promise.all(got.map((r, i) => box.put(files[i], r)));
}

self.addEventListener('install', e => e.waitUntil(save(FILES, 'reload').then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil((async () => {
  // Only tidy up our own boxes: other sites at the same github.io address share this storage.
  for (const k of await caches.keys()) if (k.startsWith('cookie-lookie-') && k !== SHELL && k !== PHOTOS) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url), home = new URL(self.registration.scope);
  if (request.method !== 'GET' || url.origin !== home.origin || !url.pathname.startsWith(home.pathname)) return;
  const path = url.pathname.slice(home.pathname.length);

  if (request.mode === 'navigate' && (path === '' || path === 'index.html')) {
    e.respondWith(caches.open(SHELL).then(b => b.match('./')).then(r => r || fetch(request)));
    e.waitUntil(save(['./', 'recipes.json'], 'no-cache').catch(() => {}));
    return;
  }
  if (path.startsWith('photos/')) {
    e.respondWith((async () => {
      const box = await caches.open(PHOTOS), old = await box.match(request);
      const fresh = fetch(request).then(async r => { if (r.ok) await box.put(request, r.clone()); return r; });
      if (!old) return fresh;
      e.waitUntil(fresh.catch(() => {}));
      return old;
    })());
    return;
  }
  e.respondWith(caches.open(SHELL).then(b => b.match(request, { ignoreSearch: true })).then(r => r || fetch(request)));
});
