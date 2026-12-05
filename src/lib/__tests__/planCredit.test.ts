import { quoteSubscription, unusedPaidCredit, type PaidOrder } from '@/lib/plans'

const DAY = 86_400_000
const now = new Date('2026-12-05T00:00:00Z')
const inDays = (n: number) => new Date(now.getTime() + n * DAY)

const order = (over: Partial<PaidOrder>): PaidOrder => ({
    toTier: 'PRO',
    months: 1,
    amount: 29000,
    credit: 0,
    newEnds: inDays(30),
    paidAt: inDays(-1),
    ...over,
})

const credit = (orders: PaidOrder[], ends: Date, currentTier: 'PRO' | 'PREMIUM' = 'PRO') =>
    unusedPaidCredit({ orders, currentTier, currentEnds: ends, now })

describe('unusedPaidCredit', () => {
    it('no da crédito por un período sin pago (fundador o asignado)', () => {
        expect(credit([], inDays(365))).toBe(0)
    })

    it('prorratea el período mensual pagado', () => {
        expect(credit([order({ newEnds: inDays(15) })], inDays(15))).toBe(14500)
    })

    it('en el ciclo anual usa lo pagado, no el precio mensual', () => {
        expect(credit([order({ months: 12, amount: 290000, newEnds: inDays(365) })], inDays(365))).toBe(290000)
    })

    it('de una renovación sobre el período de fundador solo cuenta el tramo pagado', () => {
        expect(credit([order({ newEnds: inDays(230) })], inDays(230))).toBe(29000)
    })

    it('suma renovaciones consecutivas', () => {
        expect(credit([order({ newEnds: inDays(30) }), order({ newEnds: inDays(60) })], inDays(60))).toBe(58000)
    })

    it('incluye el crédito ya pagado que se aplicó en la orden', () => {
        const upgraded = order({ toTier: 'PREMIUM', amount: 44500, credit: 14500, newEnds: inDays(30) })
        expect(credit([upgraded], inDays(30), 'PREMIUM')).toBe(59000)
    })

    it('no reutiliza órdenes consumidas por un cambio de plan posterior', () => {
        const oldAnnual = order({ months: 12, amount: 290000, newEnds: inDays(300), paidAt: inDays(-65) })
        const premium = order({ toTier: 'PREMIUM', newEnds: inDays(-10), paidAt: inDays(-40) })
        const fresh = order({ newEnds: inDays(30), paidAt: inDays(0) })
        expect(credit([oldAnnual, premium, fresh], inDays(30))).toBe(29000)
    })
})

describe('quoteSubscription al escalar', () => {
    const base = { currentTier: 'PRO' as const, currentEnds: inDays(365), targetTier: 'PREMIUM' as const, now }

    it('cobra el precio completo si no hubo pago', () => {
        expect(quoteSubscription({ ...base, months: 1 })).toMatchObject({ kind: 'UPGRADE', amount: 59000, credit: 0 })
        expect(quoteSubscription({ ...base, months: 12 })).toMatchObject({ amount: 590000, credit: 0 })
    })

    it('descuenta el crédito pagado', () => {
        expect(quoteSubscription({ ...base, months: 12, paidCredit: 290000 })).toMatchObject({ amount: 300000, credit: 290000 })
    })
})
