import { PLANS, PLAN_ORDER } from '@/lib/plans'

/** Contenido público para agentes (llms.txt, Markdown, MCP). Solo información pública, nunca datos de usuarios. */
export const SITE_URL = 'https://psydoctor.cl'

export const SITE_SUMMARY =
    'PsyDoctor es un marketplace chileno de salud mental que conecta pacientes con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud. El paciente no paga nada a la plataforma: el profesional cobra directo y emite su boleta de honorarios. PsyDoctor no cobra comisión por sesión; su ingreso es la suscripción del profesional.'

export const KEY_PAGES: { title: string; path: string; description: string }[] = [
    { title: 'Buscar profesional', path: '/buscar', description: 'Directorio de psicólogos y psiquiatras con agenda online.' },
    { title: 'Para profesionales', path: '/profesionales', description: 'Agenda, ficha clínica y teleconsulta para profesionales.' },
    { title: 'Planes', path: '/planes', description: 'Planes de suscripción para profesionales.' },
    { title: 'Programa Fundadores', path: '/fundadores', description: '20 cupos con plan Pro gratis por 12 meses.' },
    { title: 'Preguntas frecuentes', path: '/faq', description: 'Dudas de pacientes y profesionales.' },
    { title: 'Sobre PsyDoctor', path: '/nosotros', description: 'Quiénes somos y cómo funciona.' },
    { title: 'Contacto y soporte', path: '/contacto', description: 'Canal de soporte y feedback.' },
    { title: 'Términos de uso', path: '/terminos', description: 'Condiciones del servicio.' },
    { title: 'Política de privacidad', path: '/privacidad', description: 'Tratamiento de datos personales.' },
]

export function plansMarkdown(): string {
    return PLAN_ORDER.map((t) => {
        const p = PLANS[t]
        return `### ${p.name}\n${p.priceLabel}${p.periodLabel}. ${p.description}\n${p.features.filter((f) => f.status === 'available').map((f) => `- ${f.text}`).join('\n')}`
    }).join('\n\n')
}

const pagesList = () => KEY_PAGES.map((p) => `- [${p.title}](${SITE_URL}${p.path}): ${p.description}`).join('\n')

export function llmsTxt(): string {
    return `# PsyDoctor

> ${SITE_SUMMARY}

## Páginas principales

${pagesList()}

## Para agentes

- [MCP Server Card](${SITE_URL}/.well-known/mcp/server-card.json): servidor MCP de solo lectura con información pública.
- [Mapa del sitio](${SITE_URL}/sitemap.xml)
- Pide cualquier página con \`Accept: text/markdown\` para recibir su versión en Markdown.

## Notas

- Idioma: español (es-CL). Moneda: CLP.
- PsyDoctor es una plataforma de intermediación tecnológica, no un prestador de salud. En emergencia: Salud Responde 600 360 7777.
`
}

const MARKDOWN: Record<string, { title: string; body: () => string }> = {
    '/': {
        title: 'PsyDoctor — Psicólogos y psiquiatras en Chile',
        body: () => `${SITE_SUMMARY}\n\n## Cómo funciona\n\n1. El paciente busca un profesional en [/buscar](${SITE_URL}/buscar) y reserva una hora (presencial u online).\n2. El profesional confirma la cita y cobra directo al paciente.\n3. Después de la sesión, el paciente puede dejar una opinión verificada.\n\n## Planes para profesionales\n\n${plansMarkdown()}\n\n## Más información\n\n${pagesList()}\n`,
    },
    '/planes': { title: 'Planes para profesionales', body: () => `${plansMarkdown()}\n\nSin comisión por sesión.\n` },
    '/nosotros': {
        title: 'Sobre PsyDoctor',
        body: () => `${SITE_SUMMARY}\n\nPsyDoctor SpA, Santiago de Chile. Contacto: contacto@psydoctor.cl.\n\n${pagesList()}\n`,
    },
}

export function markdownFor(path: string): string | null {
    const entry = MARKDOWN[path]
    if (!entry) return null
    return `# ${entry.title}\n\n${entry.body()}`
}

export const MARKDOWN_PATHS = Object.keys(MARKDOWN)
