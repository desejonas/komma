
// Komma — service worker
// Guarda os arquivos do app no aparelho na primeira visita, para o
// Komma abrir instalado e funcionar sem internet nas vezes seguintes.
// Ao publicar uma versao nova do site, troque o numero da versao abaixo
// (komma-v94 -> komma-v142) para forcar a atualizacao em todos.
var KOMMA_VERSION = "komma-v142";
var CACHE = KOMMA_VERSION;
var CORE = [
  "./",
  "./index.html",
  "./assets/komma-k.png",
  "./og-image.png",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./favicon.ico",
  "./icons/favicon-16.png",
  "./icons/favicon-32.png",
  "./icons/favicon-48.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  // Paginas (a abertura do app): rede primeiro, para receber atualizacoes;
  // sem rede, usa a copia guardada.
  if (event.request.mode === "navigate") {
    // v142, item 14: rede primeiro, MAS com teto de 3,5 s — se a
    // busca nao assentar (radio agarrado ao voltar do alternador
    // de apps), a copia guardada entra em vez de um relancamento
    // pendurado sem pagina.
    event.respondWith(
      new Promise(function (resolve) {
        var settled = false;
        var timer = setTimeout(function () {
          if (settled) return;
          settled = true;
          caches.match("./index.html").then(resolve);
        }, 3500);
        fetch(event.request).then(function (response) {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put("./index.html", copy); });
          resolve(response);
        }).catch(function () {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          caches.match("./index.html").then(resolve);
        });
      })
    );
    return;
  }
  // Demais arquivos: copia guardada primeiro; baixa e guarda se nao tiver.
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        return response;
      });
    })
  );
});
