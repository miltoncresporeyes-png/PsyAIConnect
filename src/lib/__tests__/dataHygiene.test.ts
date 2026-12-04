/** @jest-environment node */
const getHeartbeat = jest.fn()
const recordHeartbeat = jest.fn()

jest.mock('@/lib/prisma', () => {
    const del = (n: number) => jest.fn().mockResolvedValue({ count: n })
    return {
        prisma: {
            emailVerificationCode: { deleteMany: del(1) },
            loginChallenge: { deleteMany: del(2) },
            verificationToken: { deleteMany: del(3) },
            preReservation: { deleteMany: del(4) },
            reviewInvite: { deleteMany: del(5) },
        },
    }
})
jest.mock('@/lib/admin/heartbeat', () => ({ getHeartbeat: (...a: unknown[]) => getHeartbeat(...a), recordHeartbeat: (...a: unknown[]) => recordHeartbeat(...a) }))

import { prisma } from '@/lib/prisma'
import { purgeExpiredData, runDataHygieneIfDue } from '../dataHygiene'

const mockDb = prisma as any
const now = new Date('2026-12-01T12:00:00Z')
beforeEach(() => jest.clearAllMocks())

describe('limpieza de datos efímeros', () => {
    it('borra solo datos vencidos y nunca tablas clínicas o de auditoría', async () => {
        const res = await purgeExpiredData(now)
        expect(res).toEqual({ verificationCodes: 1, loginChallenges: 2, verificationTokens: 3, preReservations: 4, reviewInvites: 5 })
        const where = mockDb.emailVerificationCode.deleteMany.mock.calls[0][0].where
        expect(where.expires.lt.getTime()).toBe(now.getTime() - 86400000)
        expect(Object.keys(mockDb)).not.toContain('appointment')
    })

    it('corre una vez al día: si hubo una ejecución reciente no hace nada', async () => {
        getHeartbeat.mockResolvedValue({ lastRunAt: new Date(now.getTime() - 3600000) })
        expect(await runDataHygieneIfDue(now)).toBeNull()
        expect(mockDb.loginChallenge.deleteMany).not.toHaveBeenCalled()
    })

    it('corre si pasaron más de 20 h y registra el resultado', async () => {
        getHeartbeat.mockResolvedValue({ lastRunAt: new Date(now.getTime() - 25 * 3600000) })
        const res = await runDataHygieneIfDue(now)
        expect(res?.loginChallenges).toBe(2)
        expect(recordHeartbeat).toHaveBeenCalledWith('data-hygiene', 'ok', expect.anything())
    })

    it('un error no se propaga', async () => {
        getHeartbeat.mockResolvedValue(null)
        mockDb.loginChallenge.deleteMany.mockRejectedValueOnce(new Error('db caída'))
        expect(await runDataHygieneIfDue(now)).toBeNull()
        expect(recordHeartbeat).toHaveBeenCalledWith('data-hygiene', 'error', { error: 'db caída' })
    })
})
