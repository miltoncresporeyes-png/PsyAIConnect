import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        id: '/',
        name: 'PsyDoctor',
        short_name: 'PsyDoctor',
        description: 'Encuentra y reserva atención con psicólogos y psiquiatras en Chile.',
        // ?source=pwa permite medir (con consentimiento) cuántas sesiones abren desde la app instalada
        start_url: '/dashboard?source=pwa',
        scope: '/',
        display: 'standalone',
        display_override: ['standalone', 'minimal-ui'],
        // Sin orientación fija: en tablets y teclados externos la app debe poder girar
        background_color: '#ffffff',
        theme_color: '#0d9488',
        lang: 'es-CL',
        dir: 'ltr',
        categories: ['health', 'medical'],
        icons: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
            { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
            { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        // Capturas para la ventana de instalación enriquecida de Android/escritorio (solo páginas públicas).
        // Los tipos de Next 14 aún no incluyen form_factor/label: de ahí el cast.
        screenshots: [
            {
                src: '/screenshots/inicio-movil.png',
                sizes: '390x844',
                type: 'image/png',
                form_factor: 'narrow',
                label: 'Inicio de PsyDoctor en el teléfono',
            },
            {
                src: '/screenshots/inicio-escritorio.png',
                sizes: '1280x800',
                type: 'image/png',
                form_factor: 'wide',
                label: 'Inicio de PsyDoctor en el computador',
            },
        ] as unknown as MetadataRoute.Manifest['screenshots'],
        shortcuts: [
            { name: 'Mis citas', url: '/dashboard/citas', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
            { name: 'Mensajes', url: '/dashboard/mensajes', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
            { name: 'Buscar profesional', url: '/buscar', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
            { name: 'Soporte', url: '/soporte', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
        ],
    }
}
