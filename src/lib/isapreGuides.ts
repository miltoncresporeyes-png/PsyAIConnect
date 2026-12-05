/**
 * Guías para solicitar reembolso o bonificación de sesiones de psicología.
 *
 * Contenido deliberadamente general: PsyDoctor no gestiona ni garantiza reembolsos y
 * no publica porcentajes de cobertura, plazos, teléfonos, códigos de prestación ni
 * rutas de menú de cada Isapre (cambian y no están verificados). Cada persona debe
 * confirmar las condiciones de su plan con su Isapre o seguro.
 */

export interface IsapreGuide {
    slug: string
    name: string
    portalUrl: string
    requirements: {
        invoice: boolean
        medicalReferral: 'required' | 'recommended' | 'optional'
        attendanceCertificate: boolean
    }
    steps: {
        web?: string[]
        app?: string[]
        inPerson?: string[]
    }
    tips: string[]
}

const ISAPRE_STEPS: IsapreGuide['steps'] = {
    web: [
        'Ingresa al sitio o a la app de tu Isapre con tu RUT y clave',
        'Busca la sección de reembolsos o de solicitudes',
        'Adjunta la boleta de honorarios de cada sesión (incluida en el Kit de Reembolso)',
        'Si tu plan lo pide, adjunta la orden o derivación médica',
        'Envía la solicitud y guarda el número de seguimiento',
    ],
    inPerson: [
        'Imprime el Kit de Reembolso con las boletas de honorarios',
        'Lleva tu cédula de identidad y, si tu plan lo pide, la orden médica',
        'Acércate a una sucursal de tu Isapre y presenta los documentos',
    ],
}

const ISAPRE_TIPS = [
    'Consulta con tu Isapre la cobertura de psicología de tu plan, sus topes y si exige orden o derivación médica',
    'Pregunta cuál es el plazo para presentar boletas: suele haber un límite de tiempo desde la fecha de la sesión',
    'El monto que se reembolsa y su aprobación los define tu Isapre según tu plan; PsyDoctor no los gestiona ni los garantiza',
]

function isapreGuide(slug: string, name: string, portalUrl: string): IsapreGuide {
    return {
        slug,
        name,
        portalUrl,
        requirements: { invoice: true, medicalReferral: 'recommended', attendanceCertificate: false },
        steps: ISAPRE_STEPS,
        tips: ISAPRE_TIPS,
    }
}

export const ISAPRE_GUIDES: Record<string, IsapreGuide> = {
    colmena: isapreGuide('colmena', 'Isapre Colmena', 'https://www.colmena.cl'),
    banmedica: isapreGuide('banmedica', 'Isapre Banmédica', 'https://www.banmedica.cl'),
    consalud: isapreGuide('consalud', 'Isapre Consalud', 'https://www.consalud.cl'),
    'cruz-blanca': isapreGuide('cruz-blanca', 'Isapre Cruz Blanca', 'https://www.cruzblanca.cl'),
    'vida-tres': isapreGuide('vida-tres', 'Isapre Vida Tres', 'https://www.vidatres.cl'),
}

export const FONASA_GUIDE: IsapreGuide = {
    slug: 'fonasa',
    name: 'FONASA',
    portalUrl: 'https://www.fonasa.cl',
    requirements: {
        invoice: false,
        medicalReferral: 'recommended',
        attendanceCertificate: false,
    },
    steps: {
        web: [
            'En FONASA la atención con profesionales particulares se paga con bono, que se compra antes de la sesión',
            'Confirma con tu profesional si tiene convenio con FONASA',
            'Revisa en www.fonasa.cl las condiciones, el copago y los requisitos que aplican a tu tramo',
        ],
    },
    tips: [
        'Las condiciones dependen de tu tramo y de la modalidad de atención: confírmalas en FONASA',
    ],
}

/**
 * Obtiene la guía de una Isapre específica
 */
export function getIsapreGuide(slug: string): IsapreGuide | null {
    if (slug === 'fonasa') {
        return FONASA_GUIDE
    }
    return ISAPRE_GUIDES[slug] || null
}

/**
 * Lista todas las guías disponibles
 */
export function getAllGuides(): IsapreGuide[] {
    return [...Object.values(ISAPRE_GUIDES), FONASA_GUIDE]
}
