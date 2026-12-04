import * as React from 'react'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Botón del sistema de diseño PsyDoctor.
 * Alturas: sm 40 (32 en escritorio) · md 44 (40 en escritorio) · lg 48. Radio 8. Foco visible.
 * Para enlaces con aspecto de botón usa `href`.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

const VARIANTS: Record<ButtonVariant, string> = {
    primary: 'bg-primary-800 text-white hover:bg-primary-900',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200',
    outline: 'border border-primary-800 text-primary-800 hover:bg-primary-50',
    ghost: 'text-slate-700 hover:bg-slate-100',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    link: 'text-primary-800 underline-offset-4 hover:underline min-h-0 px-0',
}

const SIZES: Record<ButtonSize, string> = {
    sm: 'min-h-10 px-3 text-sm sm:min-h-8',
    md: 'min-h-11 px-4 text-sm sm:min-h-10',
    lg: 'min-h-12 px-6 text-base',
    icon: 'h-11 w-11 sm:h-10 sm:w-10',
}

const BASE =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

interface CommonProps {
    variant?: ButtonVariant
    size?: ButtonSize
    loading?: boolean
    fullWidth?: boolean
}

export type ButtonProps = CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
export type ButtonLinkProps = CommonProps & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string }

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps | ButtonLinkProps>(function Button(props, ref) {
    const { variant = 'primary', size = 'md', loading = false, fullWidth = false, className, children, ...rest } = props as ButtonProps & { href?: string }
    const classes = cn(BASE, VARIANTS[variant], SIZES[size], fullWidth && 'w-full', className)

    if ('href' in props && props.href) {
        const { href, ...anchorRest } = rest as React.AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }
        return (
            <Link href={props.href} className={classes} {...(anchorRest as Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>)}>
                {children}
            </Link>
        )
    }

    const { disabled, type = 'button', ...buttonRest } = rest as React.ButtonHTMLAttributes<HTMLButtonElement>
    return (
        <button ref={ref} type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...buttonRest}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {children}
        </button>
    )
})
