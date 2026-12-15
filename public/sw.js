/*
 * The Feelgood Co. service worker. Small on purpose.
 * - Pages: network first (fresh content), with a 4s timeout on slow connections,
 *   then the cached copy, then /offline.
 * - Hashed build assets (/_next/static): cache first, they never change.
 * - Images, fonts, brand files: served from cache, refreshed in the background.
 * Bump VERSION to drop every old cache after a breaking change.
 */
const VERSION = "v1";
const PAGES = `fgc-pages-${VERSION}`;
const ASSETS = `fgc-assets-${VERSION}`;
const PRECACHE = ["/", "/about", "/offline", "/brand/logo-mask.svg"];
const NETWORK_TIMEOUT_MS = 4000;
const MAX_PAGES = 30;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => ![PAGES, ASSETS].includes(k)).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (const key of keys.slice(0, Math.max(0, keys.length - max))) await cache.delete(key);
}

async function networkFirst(request) {
  const cache = await caches.open(PAGES);
  const network = fetch(request).then((response) => {
    if (response.ok && response.type === "basic") {
      cache.put(request, response.clone()).then(() => trim(PAGES, MAX_PAGES));
    }
    return response;
  });
  network.catch(() => {}); // a late failure after the cached copy was served is expected
  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT_MS));
  try {
    const first = await Promise.race([network, timeout]);
    if (first) return first;
    const cached = await cache.match(request);
    return cached ?? (await network);
  } catch {
    return (await cache.match(request)) ?? (await cache.match("/offline")) ?? Response.error();
  }
}

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(ASSETS);
  const cached = await cache.match(request);
  const network = fetch(request)
    .then((response) => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);
  if (cached) {
    event.waitUntil(network);
    return cached;
  }
  return network;
}

async function cacheFirst(request) {
  const cache = await caches.open(ASSETS);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // never touch analytics or other hosts

  // React Server Component requests are handled by Next.js's own offline retry
  if (request.headers.has("RSC") || url.searchParams.has("_rsc")) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
  } else if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(cacheFirst(request));
  } else if (
    /\.(?:png|jpe?g|webp|avif|svg|ico|woff2?)$/.test(url.pathname) ||
    url.pathname.startsWith("/_next/image")
  ) {
    event.respondWith(staleWhileRevalidate(request, event));
  }
});
