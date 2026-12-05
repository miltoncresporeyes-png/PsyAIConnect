'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession } from 'next-auth/react'
import {
  LayoutDashboard,
  Calendar,
  Users,
  DollarSign,
  CreditCard,
  UserCheck,
  ShieldCheck,
  Settings,
  Heart,
  MessageSquare,
  Lock,
  Menu,
  X,
  Clock,
  type LucideIcon,
} from 'lucide-react'

interface NavItem {
  label: string
  href: string
  icon: LucideIcon
}

// 4 accesos fijos + "Más" (patrón de las apps del rubro; ≤ 5 destinos en la barra)
const professionalMain: NavItem[] = [
  { label: 'Hoy', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Citas', href: '/dashboard/citas', icon: Calendar },
  { label: 'Pacientes', href: '/dashboard/pacientes', icon: Users },
  { label: 'Mensajes', href: '/dashboard/mensajes', icon: MessageSquare },
]
const professionalMore: NavItem[] = [
  { label: 'Disponibilidad', href: '/dashboard/disponibilidad', icon: Clock },
  { label: 'Ingresos', href: '/dashboard/reportes', icon: DollarSign },
  { label: 'Mi perfil', href: '/dashboard/perfil', icon: UserCheck },
  { label: 'Mi plan', href: '/dashboard/suscripcion', icon: CreditCard },
  { label: 'Verificación', href: '/dashboard/perfil#verificacion', icon: ShieldCheck },
  { label: 'Ajustes', href: '/dashboard/cuenta', icon: Settings },
]
const patientMain: NavItem[] = [
  { label: 'Inicio', href: '/dashboard', icon: Heart },
  { label: 'Citas', href: '/dashboard/citas', icon: Calendar },
  { label: 'Mensajes', href: '/dashboard/mensajes', icon: MessageSquare },
  { label: 'Profesional', href: '/dashboard/profesional-asignado', icon: Users },
]
const patientMore: NavItem[] = [
  { label: 'Pagos y boletas', href: '/dashboard/pagos', icon: DollarSign },
  { label: 'Privacidad y consentimientos', href: '/dashboard/privacidad', icon: Lock },
  { label: 'Mi cuenta', href: '/dashboard/cuenta', icon: Settings },
]

function isActive(pathname: string, href: string) {
  const path = href.split('#')[0]
  return path === '/dashboard' ? pathname === path : pathname === path || pathname.startsWith(`${path}/`)
}

/** Barra inferior del panel en móvil (se monta en el layout de /dashboard, visible en todas sus páginas). */
export function MobileDashboardNav() {
  const pathname = usePathname() || ''
  const { data: session, status } = useSession()
  const [moreOpen, setMoreOpen] = useState(false)
  const role = session?.user?.role
  const visible = status === 'authenticated' && (role === 'PATIENT' || role === 'PROFESSIONAL')

  // Marca el <body> para que los botones flotantes (feedback, WhatsApp) suban sobre la barra
  useEffect(() => {
    if (!visible) return
    document.body.classList.add('has-bottom-nav')
    return () => document.body.classList.remove('has-bottom-nav')
  }, [visible])

  useEffect(() => setMoreOpen(false), [pathname])

  if (!visible) return null

  const isProfessional = role === 'PROFESSIONAL'
  const main = isProfessional ? professionalMain : patientMain
  const more = isProfessional ? professionalMore : patientMore
  const moreActive = more.some((item) => isActive(pathname, item.href))

  const itemClass = (active: boolean) =>
    `relative flex min-h-[56px] flex-1 flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs transition-colors ${
      active ? 'font-semibold text-primary-800' : 'font-medium text-slate-500 hover:text-slate-800'
    }`

  return (
    <>
      {moreOpen && (
        <div className="fixed inset-0 z-[60] bg-slate-900/40 md:hidden" onClick={() => setMoreOpen(false)}>
          <div
            id="mobile-nav-more"
            className="absolute inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] mx-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <ul>
              {more.map((item) => {
                const Icon = item.icon
                const active = isActive(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[48px] items-center gap-3 rounded-xl px-4 text-sm ${
                        active ? 'bg-primary-50 font-semibold text-primary-800' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}

      <nav
        aria-label="Navegación del panel"
        className="fixed inset-x-0 bottom-0 z-[60] border-t border-slate-200 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(15,23,42,0.06)] backdrop-blur-md md:hidden"
      >
        <div className="flex h-16 items-center">
          {main.map((item) => {
            const Icon = item.icon
            const active = isActive(pathname, item.href)
            return (
              <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={itemClass(active)}>
                <Icon className="h-5 w-5" strokeWidth={active ? 2.5 : 2} aria-hidden />
                <span className="max-w-[72px] truncate">{item.label}</span>
                {active && <span className="absolute top-0 h-1 w-8 rounded-full bg-primary-800" aria-hidden />}
              </Link>
            )
          })}
          <button
            type="button"
            onClick={() => setMoreOpen((open) => !open)}
            aria-expanded={moreOpen}
            aria-controls="mobile-nav-more"
            className={itemClass(moreActive || moreOpen)}
          >
            {moreOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            <span>Más</span>
          </button>
        </div>
      </nav>
    </>
  )
}
