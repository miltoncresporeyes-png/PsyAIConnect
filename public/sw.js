/*
 * Service worker de PsyDoctor.
 * Regla de privacidad: NUNCA se guardan en caché respuestas de /api, páginas HTML
 * ni nada autenticado (son datos de salud). Solo recursos estáticos públicos y
 * la página sin conexión.
 */
// La versión llega en la URL de registro (/sw.js?v=<build>): cada despliegue crea un caché nuevo
const VERSION = new URL(self.location.href).searchParams.get('v') || 'v1'
const STATIC_CACHE = `psydoctor-static-${VERSION}`
const OFFLINE_URL = '/offline.html'
const PRECACHE = [OFFLINE_URL, '/icons/icon-192.png', '/icons/icon-512.png']
const STATIC_PREFIXES = ['/_next/static/', '/icons/', '/images/']

// Sin skipWaiting automático: la versión nueva espera hasta que la persona toque "Actualizar"
// (la primera instalación se activa sola porque no hay otra versión controlando la página).
self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(STATIC_CACHE).then((cache) => cache.addAll(PRECACHE)))
})

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.filter((k) => k.startsWith('psydoctor-') && k !== STATIC_CACHE).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    )
})

self.addEventListener('fetch', (event) => {
    const request = event.request
    if (request.method !== 'GET') return
    const url = new URL(request.url)
    if (url.origin !== self.location.origin) return

    // Navegaciones: siempre red; si falla, página sin conexión (sin cachear HTML)
    if (request.mode === 'navigate') {
        event.respondWith(fetch(request).catch(() => caches.match(OFFLINE_URL)))
        return
    }

    // Solo estáticos públicos: cache primero
    if (STATIC_PREFIXES.some((p) => url.pathname.startsWith(p))) {
        event.respondWith(
            caches.match(request).then(
                (cached) =>
                    cached ||
                    fetch(request).then((response) => {
                        if (response.ok) {
                            const copy = response.clone()
                            caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy))
                        }
                        return response
                    })
            )
        )
    }
    // Todo lo demás (incluye /api): sin intervención del service worker
})

// Notificaciones push: el contenido llega ya redactado sin datos clínicos (src/lib/pushMessages.ts)
self.addEventListener('push', (event) => {
    let data = {}
    try {
        data = event.data ? event.data.json() : {}
    } catch (e) {
        data = {}
    }
    const title = data.title || 'PsyDoctor'
    event.waitUntil(
        self.registration.showNotification(title, {
            body: data.body || 'Tienes un aviso nuevo.',
            icon: '/icons/icon-192.png',
            badge: '/icons/icon-192.png',
            tag: data.tag || 'psydoctor',
            renotify: Boolean(data.tag),
            lang: 'es-CL',
            // Solo rutas internas: '/algo' sí, '//otro-sitio' o 'https://…' no
            data: { url: typeof data.url === 'string' && /^\/(?![\/\\])/.test(data.url) ? data.url : '/dashboard' },
        })
    )
})

self.addEventListener('notificationclick', (event) => {
    event.notification.close()
    let target = new URL(event.notification.data && event.notification.data.url ? event.notification.data.url : '/dashboard', self.location.origin)
    if (target.origin !== self.location.origin) target = new URL('/dashboard', self.location.origin)
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
            for (const client of clients) {
                if (new URL(client.url).origin === target.origin && 'focus' in client) {
                    client.navigate(target.href)
                    return client.focus()
                }
            }
            return self.clients.openWindow(target.href)
        })
    )
})
