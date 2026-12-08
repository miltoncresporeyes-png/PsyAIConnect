const BASE_URL = 'https://psydoctor.cl'

/**
 * robots.txt como route handler (en vez de robots.ts) para poder declarar Content-Signal,
 * que MetadataRoute.Robots no soporta. Las áreas privadas se bloquean aquí Y llevan `noindex`.
 * Contenido público: buscadores y respuestas de IA sí; entrenamiento de modelos no.
 */
const DISALLOW = [
    '/api/', '/admin/', '/dashboard/', '/login', '/registro', '/verificar-codigo', '/verificar-email',
    '/restablecer-contrasena', '/olvide-contrasena', '/completar-perfil', '/profesional/completar-perfil',
    '/cita/', '/pago/', '/emitir-boleta', '/403',
]

export const dynamic = 'force-static'

export function GET() {
    const body = [
        'User-agent: *',
        'Content-Signal: search=yes, ai-input=yes, ai-train=no',
        'Allow: /',
        ...DISALLOW.map((p) => `Disallow: ${p}`),
        '',
        `Host: ${BASE_URL}`,
        `Sitemap: ${BASE_URL}/sitemap.xml`,
        '',
    ].join('\n')
    return new Response(body, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
    })
}
