const CACHE = 'ritual-bomberman-v94';
const ASSETS = [
  "./assets/interfaz/guante.png",
  "./assets/mapas/uku-pacha/uku-pacha-sello-central.png",
  "./assets/mapas/compartidos/templo-fuegos-lamparas.png",
  "./assets/mapas/uku-pacha/uku-pacha-atlas.png",
  "./assets/mapas/santuario/santuario-piezas.png",
  "./assets/mapas/uku-pacha/uku-pacha-piezas.png",
  "./assets/mapas/santuario/inti-animacion.png",
  "./assets/mapas/santuario/inti-soporte.png",
  "./assets/mapas/santuario/inti-muros-fuego.png",
  "./assets/mapas/santuario/inti-muros-verdes.png",
  "./audio/music-menu.mp3",
  "./audio/music-ritual.mp3",
  "./audio/music-jurassic.mp3",
  "./audio/music-overdrive.mp3",
  "./audio/music-inti.mp3",
  "./assets/mapas/santuario/inti-tileset.png",
  "./js/inca-content.js",
  "./",
  "./assets/personajes/celebraciones/original-editado-usuario.png",
  "./assets/personajes/guante/selection-carry-v2.png",
  "./assets/personajes/derrotas/death-12.png",
  "./assets/personajes/derrotas/michia-death.png",
  "./assets/personajes/seleccion/michia-portrait-matte.png",
  "./assets/personajes/seleccion/portraits-matte.png",
  "./assets/personajes/deathmatch/laser-characters-v3.png",
  "./assets/personajes/deathmatch/laser-fixes-v4.png",
  "./assets/personajes/deathmatch/walk-down.png",
  "./assets/personajes/deathmatch/walk-left.png",
  "./assets/personajes/deathmatch/walk-right.png",
  "./assets/personajes/deathmatch/walk-up.png",
  "./assets/personajes/derrotas/bursts.png",
  "./assets/fonts/ritual-pixel.ttf",
  "./assets/interfaz/ritual-logo-pixel.png",
  "./assets/naves/expiry-explosion.png",
  "./assets/objetos/items.png",
  "./assets/mapas/jurasico/jurassic-tileset.png",
  "./assets/personajes/derrotas/max-death.png",
  "./assets/personajes/caminata/max-walk.png",
  "./assets/mapas/ritual/ritual-tileset.png",
  "./assets/objetos/charges-transparent.png",
  "./assets/naves/cometa-travieso.png",
  "./assets/personajes/caminata/bunnylicious-walk-matte.png",
  "./assets/personajes/celebraciones/celebraciones-corregidas.png",
  "./css/style.css",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./index.html",
  "./js/arena-art.js",
  "./js/audio.js",
  "./js/battle-drops.js",
  "./js/bot.js",
  "./js/celebration-frames.js",
  "./js/character-sprites.js",
  "./js/characters.js",
  "./js/constants.js",
  "./js/deathmatch-sprites.js",
  "./js/deathmatch.js",
  "./js/defeat-animation.js",
  "./js/enemy-sprites.js",
  "./js/entities.js",
  "./js/entity-glove.js",
  "./js/game.js",
  "./js/gamepad.js",
  "./js/input.js",
  "./js/level.js",
  "./js/main.js",
  "./js/max-power-arena.js",
  "./js/music-silent.js",
  "./js/pixel-fx.js",
  "./js/pixel-items.js",
  "./js/render.js",
  "./js/revenge-ships.js",
  "./js/selection-art.js",
  "./js/ship-expiry.js",
  "./js/storage.js",
  "./js/touch.js",
  "./js/update-content.js",
  "./js/victory-art.js",
  "./manifest.json",
  "./assets/personajes/caminata/michia-walk-matte.png",
  "./assets/personajes/caminata/perrotech-walk-matte.png",
  "./assets/personajes/seleccion/personajes-cabezas.png",
  "./assets/personajes/seleccion/personajes-selección.png",
  "./assets/personajes/deathmatch/poses-corregidas-a.png",
  "./assets/personajes/deathmatch/poses-corregidas-b.png",
  "./assets/personajes/caminata/psicogato-walk-matte.png",
  "./assets/personajes/derrotas/reactions.png",
  "./assets/personajes/caminata/sazonix-walk-matte.png",
  "./assets/personajes/caminata/sr-mr-walk-matte.png",
  "./js/paracas-content.js",
  "./assets/mapas/paracas/tiles.png",
  "./assets/mapas/paracas/muros.png",
  "./assets/mapas/paracas/desierto.png"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Refresh executable files on each visit. Mobile/PWA must not remain on an
  // old renderer; cached files remain available when the device is offline.
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin &&
      (event.request.mode === 'navigate' || /\.(?:html|js|css)$/.test(url.pathname))) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(event.request, {cache:'no-cache'});
        if (response.ok) {
          await cache.put(event.request, response.clone());
          return response;
        }
        return (await cache.match(event.request)) || response;
      } catch (error) {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        throw error;
      }
    })());
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok && new URL(event.request.url).origin === self.location.origin) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
