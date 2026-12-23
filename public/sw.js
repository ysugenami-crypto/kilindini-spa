const CACHE_NAME = "kilindini-menu-v1";
const MENU_URLS = ["./", "./index.html"];

async function cacheMenu() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(MENU_URLS);
}

self.addEventListener("install", (event) => {
  event.waitUntil(cacheMenu().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "CACHE_MENU") {
    event.waitUntil(cacheMenu());
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          const cache = await caches.open(CACHE_NAME);
          await cache.put("./index.html", response.clone());
          return response;
        })
        .catch(async () => {
          const cached = await caches.match("./index.html");
          return cached || caches.match("./");
        }),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then(async (response) => {
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => cached || new Response("Offline", { status: 504, statusText: "Offline" }));
      return cached || network;
    }),
  );
});
