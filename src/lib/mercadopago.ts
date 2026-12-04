/**
 * Mercado Pago Checkout Pro Integration
 * Official Docs: https://www.mercadopago.cl/developers/es/reference/preferences/_checkout_preferences/post
 */

export interface MercadoPagoPreferenceParams {
    title: string
    unitPrice: number
    quantity?: number
    currencyId?: string
    payerEmail: string
    payerName?: string
    externalReference: string // appointmentId o sub_<orderId>
    backUrls: {
        success: string
        failure: string
        pending: string
    }
    notificationUrl?: string
}

export interface MercadoPagoPreferenceResult {
    id: string
    initPoint: string
    sandboxInitPoint: string
}

/** Mercado Pago solo acepta retorno automático y notificaciones hacia direcciones públicas https (no localhost). */
function isPublicHttps(url: string | undefined): boolean {
    try {
        if (!url) return false
        const u = new URL(url)
        return u.protocol === 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(u.hostname) && !u.hostname.endsWith('.localhost')
    } catch {
        return false
    }
}

function getMercadoPagoAccessToken(): string {
    return process.env.MERCADOPAGO_ACCESS_TOKEN || ''
}

export function isMercadoPagoConfigured(): boolean {
    return Boolean(process.env.MERCADOPAGO_ACCESS_TOKEN)
}

/**
 * Create a Checkout Pro Preference in Mercado Pago
 */
export async function createMercadoPagoPreference(
    params: MercadoPagoPreferenceParams
): Promise<MercadoPagoPreferenceResult> {
    const token = getMercadoPagoAccessToken()
    if (!token) {
        throw new Error('MERCADOPAGO_ACCESS_TOKEN no está configurado en las variables de entorno.')
    }

    const payload = {
        items: [
            {
                id: params.externalReference,
                title: params.title,
                quantity: params.quantity || 1,
                unit_price: Math.round(params.unitPrice),
                currency_id: params.currencyId || 'CLP',
            },
        ],
        payer: {
            email: params.payerEmail,
            name: params.payerName || 'Profesional',
        },
        external_reference: params.externalReference,
        back_urls: params.backUrls,
        // Sin dirección pública (desarrollo local) se omite el retorno automático: la persona vuelve con el botón de Mercado Pago
        ...(isPublicHttps(params.backUrls.success) && { auto_return: 'approved' }),
        statement_descriptor: 'PSYDOCTOR',
        // El enlace de pago caduca a las 48 h: la orden pendiente no queda abierta para siempre
        expires: true,
        expiration_date_to: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
        ...(isPublicHttps(params.notificationUrl) && { notification_url: params.notificationUrl }),
    }

    const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
    })

    if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Mercado Pago API error: ${response.status} - ${errorText}`)
    }

    const data = await response.json()

    return {
        id: data.id,
        initPoint: data.init_point,
        sandboxInitPoint: data.sandbox_init_point,
    }
}

/**
 * Verify payment status by payment ID
 */
export async function getMercadoPagoPayment(paymentId: string) {
    const token = getMercadoPagoAccessToken()
    if (!token) {
        throw new Error('MERCADOPAGO_ACCESS_TOKEN no está configurado.')
    }

    const response = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Error obteniendo pago de Mercado Pago: ${errorText}`)
    }

    return response.json()
}
