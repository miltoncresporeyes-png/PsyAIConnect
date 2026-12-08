import { SITE_URL } from '@/lib/agentContent'

export const dynamic = 'force-static'

/** MCP Server Card (SEP-1649). El servidor es de solo lectura y expone solo información pública. */
export function GET() {
    return Response.json(
        {
            $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
            version: '1.0',
            protocolVersion: '2025-06-18',
            serverInfo: { name: 'psydoctor', title: 'PsyDoctor', version: '1.0.0' },
            description: 'Información pública de PsyDoctor: qué es, planes para profesionales y páginas clave.',
            documentationUrl: `${SITE_URL}/llms.txt`,
            transport: { type: 'streamable-http', endpoint: `${SITE_URL}/api/mcp` },
            capabilities: { tools: { listChanged: false } },
            authentication: { required: false },
        },
        { headers: { 'Cache-Control': 'public, max-age=3600', 'Access-Control-Allow-Origin': '*' } }
    )
}
