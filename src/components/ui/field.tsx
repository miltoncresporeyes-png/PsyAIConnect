import * as React from 'react'
import { cn } from '@/lib/utils'

/** Campo de formulario: etiqueta, control, ayuda y error con espaciado y ARIA consistentes. */
export function Field({
    label,
    htmlFor,
    hint,
    error,
    required,
    children,
    className,
}: {
    label: string
    htmlFor: string
    hint?: string
    error?: string | null
    required?: boolean
    children: React.ReactNode
    className?: string
}) {
    return (
        <div className={cn('space-y-2', className)}>
            <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700">
                {label} {required && <span className="text-red-600" aria-hidden>*</span>}
            </label>
            {children}
            {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
            {error && (
                <p role="alert" className="text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    )
}

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }>(function Input(
    { className, invalid, ...props },
    ref
) {
    return <input ref={ref} aria-invalid={invalid || undefined} className={cn('input', invalid && 'input-error', className)} {...props} />
})
