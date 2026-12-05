import { formatCLP } from '@/lib/format'
import { PLANS, type PlanTier } from '@/lib/plans'

/** Origen del período vigente: beneficio de fundador, pago en línea u otra asignación (sin pago registrado). */
export type PeriodSource =
    | { kind: 'founder' }
    | { kind: 'paid'; months: number; amount: number }
    | { kind: 'unpaid' }

/** Línea bajo el nombre del plan: qué se pagó realmente por el período vigente. */
export function periodPriceText(tier: PlanTier, source: PeriodSource): string {
    const plan = PLANS[tier]
    const monthly = `${plan.priceLabel} ${plan.periodLabel}`
    if (source.kind === 'founder') return `Sin costo por el Programa Fundadores. Precio normal: ${monthly}.`
    if (source.kind === 'paid') {
        const length = source.months === 1 ? '1 mes' : `${source.months} meses`
        return `Último pago: ${formatCLP(source.amount)} por ${length}. Precio mensual: ${monthly}.`
    }
    return `Precio normal: ${monthly}. Este período no registra un pago.`
}
