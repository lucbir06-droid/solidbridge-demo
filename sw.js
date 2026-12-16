// Necesario para que la app se pueda instalar. A propósito NO guarda nada en caché:
// los datos del negocio siempre vienen frescos del servidor y nunca quedan copiados en el equipo.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', () => {})
