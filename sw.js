/*
 * InselDeutsch's complete, versioned offline shell.
 * Bump VERSION whenever any precached file changes. The active worker serves
 * one complete version until a waiting update is accepted (or all tabs close).
 */
const VERSION = '1.2.0';
const SCOPE = self.registration.scope;
const CACHE_PREFIX = `insel-deutsch:${encodeURIComponent(SCOPE)}:`;
const CACHE_NAME = `${CACHE_PREFIX}${VERSION}`;
const SHELL_FILES = [
  './index.html',
  './styles.css',
  './js/app.js',
  './js/i18n.js',
  './js/sync.js',
  './js/sync-config.js',
  './js/engine.js',
  './data/course.js',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
];
const SHELL_URLS = SHELL_FILES.map((path) => new URL(path, SCOPE).href);
const SHELL_SET = new Set(SHELL_URLS);
const INDEX_URL = new URL('./index.html', SCOPE).href;
const ROOT_PATH = new URL(SCOPE).pathname;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      // Cache.addAll commits as one batch only if every resource succeeds.
      // Reload bypasses HTTP-cache reuse while fetching a new app version.
      await cache.addAll(SHELL_URLS.map((url) => new Request(url, {
        cache: 'reload',
        credentials: 'same-origin',
      })));
    } catch (error) {
      await caches.delete(CACHE_NAME);
      throw error;
    }
    // Deliberately do not skipWaiting: an ongoing lesson keeps its app version.
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const scopeURL = new URL(SCOPE);
  // Never intercept another app, GitHub Pages project, or external source.
  if (url.origin !== scopeURL.origin || !url.pathname.startsWith(ROOT_PATH)) return;

  // The app uses hash routing. Only its actual document URLs get index.html;
  // unknown paths retain ordinary HTTP/404 behavior instead of hiding mistakes.
  const isDocument = request.mode === 'navigate'
    && (url.pathname === ROOT_PATH || url.pathname === new URL(INDEX_URL).pathname);
  const canonicalURL = new URL(url.pathname, url.origin).href;
  if (!isDocument && !SHELL_SET.has(canonicalURL)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cacheURL = isDocument ? INDEX_URL : canonicalURL;
    const cached = await cache.match(cacheURL);
    if (cached) return cached;
    // A browser may evict storage. Recover just this known resource online;
    // successful complete installs normally never enter this branch.
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        await cache.put(cacheURL, response.clone());
      }
      return response;
    } catch {
      return new Response(
        isDocument
          ? 'InselDeutsch is not downloaded on this device yet. Open the app once with an internet connection, then try again.'
          : 'This offline file is unavailable. Reconnect once to refresh InselDeutsch.',
        { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
      );
    }
  })());
});
