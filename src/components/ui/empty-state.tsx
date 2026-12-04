import * as React from 'react'
import { cn } from '@/lib/utils'

/** Estado vacío estándar: icono, título, explicación y una acción clara. */
export function EmptyState({
    icon,
    title,
    description,
    action,
    className,
}: {
    icon?: React.ReactNode
    title: string
    description?: string
    action?: React.ReactNode
    className?: string
}) {
    return (
        <div className={cn('flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center', className)}>
            {icon && <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">{icon}</div>}
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            {description && <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">{description}</p>}
            {action && <div className="mt-6">{action}</div>}
        </div>
    )
}
