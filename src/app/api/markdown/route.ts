import { markdownFor } from '@/lib/agentContent'

export const dynamic = 'force-dynamic'

/** Versión Markdown de páginas públicas; el middleware reescribe aquí cuando el cliente pide `Accept: text/markdown`. */
export function GET(req: Request) {
    const path = new URL(req.url).searchParams.get('path') || '/'
    const md = markdownFor(path)
    if (!md) return new Response('No encontrado', { status: 404 })
    return new Response(md, {
        headers: { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept', 'Cache-Control': 'public, max-age=300' },
    })
}
