'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'

/**
 * Botón de un plan en /planes. Un profesional con sesión va a contratar a su panel;
 * si fuera a /registro, esa página lo devolvería al dashboard sin llegar al pago.
 */
export function PlanCta({ guestHref, guestLabel, className }: { guestHref: string; guestLabel: string; className: string }) {
    const { data: session } = useSession()
    const isProfessional = session?.user?.role === 'PROFESSIONAL'

    return (
        <Link href={isProfessional ? '/dashboard/suscripcion' : guestHref} className={className}>
            {isProfessional ? 'Ver en mi plan' : guestLabel}
        </Link>
    )
}
