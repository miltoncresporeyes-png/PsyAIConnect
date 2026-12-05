import { periodPriceText } from '@/lib/subscriptionPeriod'

describe('periodPriceText', () => {
    it('aclara que el beneficio de fundador no tiene costo', () => {
        expect(periodPriceText('PRO', { kind: 'founder' })).toMatch(/Sin costo por el Programa Fundadores.*29\.000 \/ mes/)
    })

    it('distingue lo pagado en un ciclo anual del precio mensual', () => {
        const text = periodPriceText('PRO', { kind: 'paid', months: 12, amount: 290000 })
        expect(text).toMatch(/290\.000 por 12 meses/)
        expect(text).toMatch(/Precio mensual: \$29\.000/)
    })

    it('usa singular en un ciclo mensual', () => {
        expect(periodPriceText('PREMIUM', { kind: 'paid', months: 1, amount: 59000 })).toMatch(/por 1 mes\./)
    })

    it('no presenta como pagado un período sin pago', () => {
        expect(periodPriceText('PRO', { kind: 'unpaid' })).toMatch(/no registra un pago/)
    })
})
