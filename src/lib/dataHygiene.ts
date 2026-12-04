import { prisma } from '@/lib/prisma'
import { getHeartbeat, recordHeartbeat } from '@/lib/admin/heartbeat'

const DAY = 24 * 60 * 60 * 1000
export const HYGIENE_HEARTBEAT = 'data-hygiene'
/** Mínimo entre dos limpiezas (se ejecuta como máximo una vez al día aunque el cron corra cada 10 minutos). */
export const HYGIENE_EVERY_MS = 20 * 60 * 60 * 1000

export interface HygieneResult {
    verificationCodes: number
    loginChallenges: number
    verificationTokens: number
    preReservations: number
    reviewInvites: number
}

/**
 * Borra datos efímeros ya vencidos para que la base no crezca sin control:
 * códigos de verificación y de inicio de sesión, tokens, pre-reservas y invitaciones a opinar vencidas.
 * NO toca nada con valor clínico, legal o de auditoría (citas, notas, opiniones, tickets, AdminLog, AuditLog).
 */
export async function purgeExpiredData(now = new Date()): Promise<HygieneResult> {
    const ago = (ms: number) => new Date(now.getTime() - ms)
    const [verificationCodes, loginChallenges, verificationTokens, preReservations, reviewInvites] = await Promise.all([
        prisma.emailVerificationCode.deleteMany({ where: { expires: { lt: ago(DAY) } } }),
        prisma.loginChallenge.deleteMany({ where: { expires: { lt: ago(7 * DAY) } } }),
        prisma.verificationToken.deleteMany({ where: { expires: { lt: ago(DAY) } } }),
        prisma.preReservation.deleteMany({ where: { expiresAt: { lt: ago(DAY) } } }),
        prisma.reviewInvite.deleteMany({ where: { expiresAt: { lt: ago(90 * DAY) } } }),
    ])
    return {
        verificationCodes: verificationCodes.count,
        loginChallenges: loginChallenges.count,
        verificationTokens: verificationTokens.count,
        preReservations: preReservations.count,
        reviewInvites: reviewInvites.count,
    }
}

/** Ejecuta la limpieza si pasaron más de 20 h desde la última vez. Nunca lanza. */
export async function runDataHygieneIfDue(now = new Date()): Promise<HygieneResult | null> {
    try {
        const last = await getHeartbeat(HYGIENE_HEARTBEAT)
        if (last && now.getTime() - last.lastRunAt.getTime() < HYGIENE_EVERY_MS) return null
        const result = await purgeExpiredData(now)
        await recordHeartbeat(HYGIENE_HEARTBEAT, 'ok', { result })
        return result
    } catch (error) {
        console.error('[limpieza] error:', error)
        await recordHeartbeat(HYGIENE_HEARTBEAT, 'error', { error: error instanceof Error ? error.message : String(error) })
        return null
    }
}
