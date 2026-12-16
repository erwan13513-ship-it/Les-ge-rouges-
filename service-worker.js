importScripts("./version.js");
const CACHE = "les-ages-rouges-" + AR_VERSION;
const SKILL_ICONS = [
  "./assets/skills/bb4.webp","./assets/skills/bb5.webp","./assets/skills/bb6.webp","./assets/skills/bb7.webp","./assets/skills/bb8.webp",
  "./assets/skills/bc4.webp","./assets/skills/bc5.webp","./assets/skills/bc6.webp","./assets/skills/bc7.webp","./assets/skills/bc8.webp",
  "./assets/skills/bd4.webp","./assets/skills/bd5.webp","./assets/skills/bd6.webp","./assets/skills/bd7.webp","./assets/skills/bd8.webp",
  "./assets/skills/bm1.webp","./assets/skills/bm2.webp","./assets/skills/bm3.webp","./assets/skills/bm4.webp","./assets/skills/bm5.webp",
  "./assets/skills/be1.webp","./assets/skills/be2.webp","./assets/skills/be3.webp","./assets/skills/be4.webp","./assets/skills/be5.webp",
  "./assets/skills/bu1.webp","./assets/skills/bu2.webp","./assets/skills/bu3.webp","./assets/skills/bu4.webp","./assets/skills/bu5.webp",
  "./assets/skills/bj1.webp",
  "./assets/skills/sd1.webp","./assets/skills/sd2.webp","./assets/skills/sj1.webp","./assets/skills/sj2.webp",
  "./assets/skills/sc4.webp","./assets/skills/sc5.webp","./assets/skills/sc6.webp",
  "./assets/skills/sor_base_fire.webp","./assets/skills/sor_base_ice.webp","./assets/skills/sor_base_lightning.webp","./assets/skills/sor_base_arcane.webp","./assets/skills/sor_base_dual.webp",
  "./assets/skills/sor_core_fireball.webp","./assets/skills/sor_core_ice_lance.webp","./assets/skills/sor_core_beam.webp","./assets/skills/sor_core_confluence.webp","./assets/skills/sor_core_blades.webp",
  "./assets/skills/sor_def_fire.webp","./assets/skills/sor_def_crystal.webp","./assets/skills/sor_def_transfer.webp","./assets/skills/sor_def_sphere.webp","./assets/skills/sor_def_wall.webp",
  "./assets/skills/sor_sum_familiar.webp","./assets/skills/sor_sum_blades.webp","./assets/skills/sor_sum_storm.webp","./assets/skills/sor_sum_hydra.webp","./assets/skills/sor_sum_golem.webp",
  "./assets/skills/sor_master_volcano.webp","./assets/skills/sor_master_blizzard.webp","./assets/skills/sor_master_thunder.webp","./assets/skills/sor_master_vortex.webp","./assets/skills/sor_master_cataclysm.webp",
  "./assets/skills/sor_ult_phoenix.webp","./assets/skills/sor_ult_dragon.webp","./assets/skills/sor_ult_thunder.webp","./assets/skills/sor_ult_rift.webp","./assets/skills/sor_ult_apotheosis.webp",
  "./assets/ui/fond-arbre.webp","./assets/ui/plaque.webp","./assets/ui/fiche.webp","./assets/ui/medaillon.webp","./assets/ui/castle_brick_512.webp","./assets/ui/stone_dark_256.webp","./assets/ui/wood_planks_256.webp","./assets/ui/metal_plate_256.webp","./assets/ui/leather_256.webp","./assets/ui/slot-frame-red.webp"
];
const GAME = "./Les-Ages-Rouges-Version-Confluences.html";
const ZAMPIRI = "./zampiri.html";
const SHELL = [
  "./",
  "./index.html",
  GAME,
  ZAMPIRI,
  "./sorcier-competences.js",
  "./arbre-competences.js",
  "./barbare-competences.js",
  "./arbre-rendu.js",
  "./version.js",
  "./vendor/three.min.js",
  "./manifest.webmanifest",
  "./assets/panneau-competence.png",
  "./icons/icon-192.png?v=4",
  "./icons/icon-512.png?v=4"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL))
      .then(() => caches.open(CACHE))
      .then(cache => Promise.all(SKILL_ICONS.map(u => cache.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith("les-ages-rouges-") && key !== CACHE).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  // Always try the network first for HTML so an installed shortcut gets the latest game.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response && response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
        }
        return response;
      } catch {
        return await caches.match(request) || await caches.match("./index.html");
      }
    })());
    return;
  }

  // Cache static assets for quicker repeat visits.
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response && response.ok) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
    }
    return response;
  })());
});
