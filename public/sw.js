// Retira o service worker legado para que a aplicação use a versão atual da rede.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
