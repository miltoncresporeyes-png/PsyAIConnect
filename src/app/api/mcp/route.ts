import { KEY_PAGES, SITE_SUMMARY, SITE_URL } from '@/lib/agentContent'
import { PLANS, PLAN_ORDER } from '@/lib/plans'

export const dynamic = 'force-dynamic'

/** Servidor MCP mínimo, sin estado y de solo lectura (JSON-RPC sobre HTTP). Nunca toca datos de usuarios. */
const TOOLS = [
    { name: 'get_platform_info', description: 'Qué es PsyDoctor y cómo funciona.', inputSchema: { type: 'object', properties: {} } },
    { name: 'list_plans', description: 'Planes de suscripción para profesionales (CLP).', inputSchema: { type: 'object', properties: {} } },
    { name: 'list_pages', description: 'Páginas públicas clave del sitio.', inputSchema: { type: 'object', properties: {} } },
]

function callTool(name: string): unknown {
    switch (name) {
        case 'get_platform_info':
            return { summary: SITE_SUMMARY, url: SITE_URL, country: 'CL', language: 'es-CL', currency: 'CLP', sessionCommission: 0 }
        case 'list_plans':
            return PLAN_ORDER.map((t) => ({
                tier: t,
                name: PLANS[t].name,
                monthlyPriceCLP: PLANS[t].monthlyPrice,
                description: PLANS[t].description,
            }))
        case 'list_pages':
            return KEY_PAGES.map((p) => ({ ...p, url: `${SITE_URL}${p.path}` }))
        default:
            return undefined
    }
}

const rpcError = (id: unknown, code: number, message: string) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } })

export async function POST(req: Request) {
    let msg: { id?: unknown; method?: string; params?: { name?: string } }
    try {
        msg = await req.json()
    } catch {
        return Response.json(rpcError(null, -32700, 'JSON inválido'), { status: 400 })
    }
    const { id, method } = msg
    if (typeof method === 'string' && method.startsWith('notifications/')) return new Response(null, { status: 202 })

    if (method === 'initialize') {
        return Response.json({
            jsonrpc: '2.0',
            id,
            result: {
                protocolVersion: '2025-06-18',
                capabilities: { tools: { listChanged: false } },
                serverInfo: { name: 'psydoctor', version: '1.0.0' },
            },
        })
    }
    if (method === 'ping') return Response.json({ jsonrpc: '2.0', id, result: {} })
    if (method === 'tools/list') return Response.json({ jsonrpc: '2.0', id, result: { tools: TOOLS } })
    if (method === 'tools/call') {
        const data = callTool(msg.params?.name ?? '')
        if (data === undefined) return Response.json(rpcError(id, -32602, 'Herramienta desconocida'))
        return Response.json({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(data) }] } })
    }
    return Response.json(rpcError(id, -32601, 'Método no soportado'))
}

export function GET() {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } })
}
