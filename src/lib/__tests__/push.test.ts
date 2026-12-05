jest.mock('@/lib/prisma', () => ({ prisma: { user: { findUnique: jest.fn() }, pushSubscription: {} } }))
jest.mock('web-push', () => ({ __esModule: true, default: { setVapidDetails: jest.fn(), sendNotification: jest.fn() } }))

import { isPushEnabledFor, pushRollout, sendPushToUser } from '@/lib/push'
import { pushMessages } from '@/lib/pushMessages'
import { prisma } from '@/lib/prisma'

const ENV = { ...process.env }

function withVapid() {
    process.env.VAPID_PUBLIC_KEY = 'BPub'
    process.env.VAPID_PRIVATE_KEY = 'priv'
    process.env.VAPID_SUBJECT = 'mailto:soporte@example.com'
}

afterEach(() => {
    process.env = { ...ENV }
    jest.clearAllMocks()
})

describe('pushMessages', () => {
    const all = [
        pushMessages.appointmentRequest(),
        pushMessages.appointmentConfirmed('18:00'),
        pushMessages.appointmentNotAccepted(),
        pushMessages.reminder24h('09:30', true),
        pushMessages.reminder24h('09:30', false),
        pushMessages.reminder2h('09:30', 'cita-123'),
        pushMessages.newMessage(),
    ]

    it('solo usan rutas internas', () => {
        for (const p of all) expect(p.url).toMatch(/^\/(?![/\\])/)
    })

    it('no aceptan datos personales: la firma solo recibe hora e id', () => {
        // Si alguien agrega nombres o texto libre a la firma, esta prueba obliga a revisarlo
        expect(pushMessages.appointmentConfirmed.length).toBe(1)
        expect(pushMessages.reminder24h.length).toBe(2)
        expect(pushMessages.reminder2h.length).toBe(2)
        expect(pushMessages.newMessage.length).toBe(0)
    })

    it('el id de la cita va codificado en la ruta', () => {
        expect(pushMessages.reminder2h('10:00', '../x?y').url).toBe('/dashboard/citas/..%2Fx%3Fy')
    })

    it('títulos y cuerpos cortos (caben en la pantalla bloqueada)', () => {
        for (const p of all) {
            expect(p.title.length).toBeLessThanOrEqual(40)
            expect(p.body.length).toBeLessThanOrEqual(90)
        }
    })
})

describe('despliegue gradual', () => {
    it('apagado por defecto y sin claves', () => {
        delete process.env.PUSH_ENABLED
        expect(pushRollout()).toBe('off')
        expect(isPushEnabledFor('ADMIN')).toBe(false)
    })

    it('valores inválidos equivalen a off', () => {
        process.env.PUSH_ENABLED = 'yes'
        expect(pushRollout()).toBe('off')
    })

    it('respeta la etapa según el rol', () => {
        withVapid()
        expect(isPushEnabledFor('ADMIN', 'admin')).toBe(true)
        expect(isPushEnabledFor('PROFESSIONAL', 'admin')).toBe(false)
        expect(isPushEnabledFor('PROFESSIONAL', 'professional')).toBe(true)
        expect(isPushEnabledFor('PATIENT', 'professional')).toBe(false)
        expect(isPushEnabledFor('PATIENT', 'all')).toBe(true)
        expect(isPushEnabledFor(null, 'all')).toBe(false)
    })

    it('sin claves VAPID no se habilita aunque PUSH_ENABLED=all', () => {
        delete process.env.VAPID_PRIVATE_KEY
        expect(isPushEnabledFor('PATIENT', 'all')).toBe(false)
    })
})

describe('sendPushToUser', () => {
    it('no consulta la base si push está apagado', async () => {
        withVapid()
        process.env.PUSH_ENABLED = 'off'
        const r = await sendPushToUser('u1', pushMessages.newMessage())
        expect(r).toEqual({ sent: 0, removed: 0 })
        expect(prisma.user.findUnique).not.toHaveBeenCalled()
    })

    it('no envía a cuentas desactivadas', async () => {
        withVapid()
        process.env.PUSH_ENABLED = 'all'
        ;(prisma.user.findUnique as jest.Mock).mockResolvedValue({ role: 'PATIENT', isActive: false, pushSubscriptions: [{ id: 's' }] })
        const r = await sendPushToUser('u1', pushMessages.newMessage())
        expect(r.sent).toBe(0)
    })
})
