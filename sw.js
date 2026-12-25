// Lets Cookie Lookie open from the home screen with no internet.
// The page and every recipe are saved on the first visit. Cookie pictures are saved as they are seen, and the page draws any that are missing.
// Each time the app opens it looks for a newer page and newer recipes, and shows them the next time it opens,
// so there is nothing to change in this file when you edit a recipe.
const SHELL = 'cookie-lookie-shell-13', PICTURES = 'cookie-lookie-drawings-4', READER = 'cookie-lookie-reader-1';
const FILES = [
  './',
  'recipes.json',
  'manifest.webmanifest',
  'fonts/fonts.css',
  'fonts/book.woff2',
  'fonts/numbers.woff2',
  'fonts/hand.woff2',
  'art/title.webp',
  'art/counter.webp',
  'art/counter-wide.webp',
  'art/paper.webp',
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
  for (const k of await caches.keys()) if (k.startsWith('cookie-lookie-') && k !== SHELL && k !== PICTURES && k !== READER) await caches.delete(k);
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
  // The photo reader is big, so it is only fetched when someone first reads a photo, and kept after that
  if (path.startsWith('drawings/') || path.startsWith('reader/')) {
    e.respondWith((async () => {
      const box = await caches.open(path.startsWith('reader/') ? READER : PICTURES), old = await box.match(request);
      if (old) return old;
      const r = await fetch(request);
      if (r.ok) {
        const copy = r.clone();
        // Each picture's address ends in a tag that changes when the drawing does, so drop any older copy of the same one
        e.waitUntil((async () => {
          for (const k of await box.keys(request, { ignoreSearch: true })) if (k.url !== request.url) await box.delete(k);
          await box.put(request, copy);
        })());
      }
      return r;
    })());
    return;
  }
  e.respondWith(caches.open(SHELL).then(b => b.match(request, { ignoreSearch: true })).then(r => r || fetch(request)));
});
