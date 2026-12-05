import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { z } from 'zod'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { checkRateLimit } from '@/lib/rateLimit'
import { isPushEnabledFor, MAX_SUBSCRIPTIONS_PER_USER, vapidPublicKey } from '@/lib/push'

export const dynamic = 'force-dynamic'

/** GET: ¿están disponibles las notificaciones para esta persona? y la clave pública VAPID. */
export async function GET() {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    const enabled = isPushEnabledFor(session.user.role)
    return NextResponse.json({ enabled, publicKey: enabled ? vapidPublicKey() : null })
}

const subscribeSchema = z.object({
    endpoint: z
        .string()
        .url()
        .max(1000)
        .refine((u) => u.startsWith('https://'), 'El endpoint debe ser https'),
    keys: z.object({
        p256dh: z.string().min(16).max(200),
        auth: z.string().min(8).max(100),
    }),
})

/** POST: registra (o actualiza) la suscripción de este dispositivo. */
export async function POST(request: Request) {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    if (!isPushEnabledFor(session.user.role)) {
        return NextResponse.json({ error: 'Las notificaciones aún no están disponibles para tu cuenta' }, { status: 403 })
    }
    const limit = checkRateLimit(`push:subscribe:${session.user.id}`, { limit: 10, windowMs: 60 * 1000 })
    if (!limit.allowed) return NextResponse.json({ error: 'Demasiados intentos. Espera un momento.' }, { status: 429 })

    const parsed = subscribeSchema.safeParse(await request.json().catch(() => null))
    if (!parsed.success) return NextResponse.json({ error: 'Suscripción inválida' }, { status: 400 })
    const { endpoint, keys } = parsed.data
    const userId = session.user.id
    const userAgent = request.headers.get('user-agent')?.slice(0, 300) || null

    // El endpoint identifica al dispositivo: si estaba asociado a otra cuenta (sesión compartida), pasa a esta
    await prisma.pushSubscription.upsert({
        where: { endpoint },
        create: { userId, endpoint, p256dh: keys.p256dh, auth: keys.auth, userAgent },
        update: { userId, p256dh: keys.p256dh, auth: keys.auth, userAgent },
    })

    const subs = await prisma.pushSubscription.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        select: { id: true },
    })
    if (subs.length > MAX_SUBSCRIPTIONS_PER_USER) {
        await prisma.pushSubscription.deleteMany({ where: { id: { in: subs.slice(MAX_SUBSCRIPTIONS_PER_USER).map((s) => s.id) } } })
    }

    return NextResponse.json({ ok: true }, { status: 201 })
}

const unsubscribeSchema = z.object({ endpoint: z.string().url().max(1000) })

/** DELETE: quita la suscripción de este dispositivo (solo si es de esta persona). */
export async function DELETE(request: Request) {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    const parsed = unsubscribeSchema.safeParse(await request.json().catch(() => null))
    if (!parsed.success) return NextResponse.json({ error: 'Solicitud inválida' }, { status: 400 })
    await prisma.pushSubscription.deleteMany({ where: { endpoint: parsed.data.endpoint, userId: session.user.id } })
    return NextResponse.json({ ok: true })
}
