import webpush from 'web-push'
import { prisma } from '@/lib/prisma'
import type { PushPayload } from '@/lib/pushMessages'

/**
 * Notificaciones push web (Android, escritorio e iPhone/iPad con la app instalada, iOS ≥ 16.4).
 *
 * Variables: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (mailto:… o https://…)
 * y PUSH_ENABLED para el despliegue gradual:
 *   off (por defecto) · admin · professional (admin + profesionales) · all
 * Sin claves o con PUSH_ENABLED=off todo es un no-op: el correo sigue siendo el canal principal.
 */

export type PushRollout = 'off' | 'admin' | 'professional' | 'all'
type Role = 'ADMIN' | 'PROFESSIONAL' | 'PATIENT' | string

/** Máximo de dispositivos por persona: al superar se elimina el más antiguo */
export const MAX_SUBSCRIPTIONS_PER_USER = 10

export function pushRollout(): PushRollout {
    const value = (process.env.PUSH_ENABLED || 'off').trim().toLowerCase()
    return value === 'admin' || value === 'professional' || value === 'all' ? value : 'off'
}

export function vapidPublicKey(): string | null {
    return process.env.VAPID_PUBLIC_KEY?.trim() || null
}

function isConfigured(): boolean {
    return Boolean(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY && process.env.VAPID_SUBJECT)
}

/** ¿Puede esta persona usar push según la etapa del despliegue? */
export function isPushEnabledFor(role: Role | null | undefined, rollout: PushRollout = pushRollout()): boolean {
    if (!isConfigured() || !role) return false
    if (rollout === 'all') return true
    if (rollout === 'professional') return role === 'ADMIN' || role === 'PROFESSIONAL'
    if (rollout === 'admin') return role === 'ADMIN'
    return false
}

let vapidReady = false
function ensureVapid() {
    if (vapidReady) return
    webpush.setVapidDetails(process.env.VAPID_SUBJECT!, process.env.VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!)
    vapidReady = true
}

/**
 * Envía una notificación a todos los dispositivos de la persona. Nunca lanza.
 * Borra las suscripciones que el servicio de push declara inexistentes (404/410).
 */
export async function sendPushToUser(userId: string, payload: PushPayload): Promise<{ sent: number; removed: number }> {
    const result = { sent: 0, removed: 0 }
    if (!isConfigured() || pushRollout() === 'off') return result
    try {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { role: true, isActive: true, pushSubscriptions: true },
        })
        if (!user?.isActive || !isPushEnabledFor(user.role) || user.pushSubscriptions.length === 0) return result
        ensureVapid()
        const body = JSON.stringify(payload)
        await Promise.all(
            user.pushSubscriptions.map(async (sub) => {
                try {
                    await webpush.sendNotification(
                        { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
                        body,
                        { TTL: 12 * 60 * 60, urgency: 'normal', topic: payload.tag.slice(0, 32) }
                    )
                    result.sent++
                    await prisma.pushSubscription.update({ where: { id: sub.id }, data: { lastUsedAt: new Date() } }).catch(() => {})
                } catch (error) {
                    const status = (error as { statusCode?: number }).statusCode
                    if (status === 404 || status === 410) {
                        await prisma.pushSubscription.delete({ where: { id: sub.id } }).catch(() => {})
                        result.removed++
                    } else {
                        console.error('[push] Envío fallido:', status ?? error)
                    }
                }
            })
        )
    } catch (error) {
        console.error('[push] Error inesperado:', error)
    }
    return result
}
