'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'

const GA_ID = 'G-81WFYEW04G'
const STORAGE_KEY = 'psydoctor_cookie_consent'
export const COOKIE_SETTINGS_EVENT = 'psydoctor:cookie-settings'

type Consent = { analytics: boolean; at: string; v: 1 }

function readConsent(): Consent | null {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return null
        const parsed = JSON.parse(raw) as Consent
        return typeof parsed.analytics === 'boolean' ? parsed : null
    } catch {
        return null
    }
}

/** Borra las cookies de Google Analytics (`_ga`, `_ga_*`) del dominio. */
function clearAnalyticsCookies() {
    const host = window.location.hostname
    const domains = [host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
    for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
        if (name === '_ga' || name.startsWith('_ga_') || name === '_gid') {
            for (const d of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
        }
    }
}

/**
 * Consentimiento de cookies: la analítica (Google Analytics) NO se carga hasta que la persona la acepta,
 * y rechazar es tan fácil como aceptar. Las cookies esenciales (sesión) no requieren consentimiento.
 * La elección se puede cambiar en cualquier momento desde "Preferencias de cookies" en el pie de página.
 */
export function CookieConsent() {
    const [consent, setConsent] = useState<Consent | null>(null)
    const [open, setOpen] = useState(false)
    const [ready, setReady] = useState(false)

    useEffect(() => {
        const stored = readConsent()
        setConsent(stored)
        setOpen(stored === null)
        setReady(true)
        const reopen = () => setOpen(true)
        window.addEventListener(COOKIE_SETTINGS_EVENT, reopen)
        return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen)
    }, [])

    const choose = useCallback((analytics: boolean) => {
        const next: Consent = { analytics, at: new Date().toISOString(), v: 1 }
        const hadAnalytics = readConsent()?.analytics === true
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        setConsent(next)
        setOpen(false)
        if (!analytics && hadAnalytics) {
            // Revocación: se desactiva la medición, se borran sus cookies y se recarga sin el script
            ;(window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true
            clearAnalyticsCookies()
            window.location.reload()
        }
    }, [])

    return (
        <>
            {ready && consent?.analytics && (
                <>
                    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
                    <Script id="ga-init" strategy="afterInteractive">
                        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
                    </Script>
                </>
            )}

            {ready && open && (
                <div role="dialog" aria-modal="false" aria-labelledby="cookie-title" aria-describedby="cookie-desc" className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-4">
                    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-lg sm:p-6">
                        <h2 id="cookie-title" className="text-base font-semibold text-slate-900">Tu privacidad y las cookies</h2>
                        <p id="cookie-desc" className="mt-1 text-sm leading-relaxed text-slate-600">
                            Usamos cookies <strong>esenciales</strong> para mantener tu sesión y la seguridad del sitio; no requieren tu consentimiento. Con tu permiso también usamos
                            <strong> analítica (Google Analytics)</strong> para medir de forma agregada cómo se usa PsyDoctor. No usamos cookies publicitarias ni analítica dentro de tu ficha o tus sesiones. Puedes cambiar tu decisión cuando quieras en
                            &quot;Preferencias de cookies&quot;, al final de la página. Más información en nuestra{' '}
                            <Link href="/privacidad#seccion-10" className="font-medium text-teal-700 underline">Política de Privacidad</Link>.
                        </p>
                        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
                            <button type="button" onClick={() => choose(false)} className="min-h-[44px] rounded-xl border border-slate-300 px-6 text-sm font-semibold text-slate-800 hover:bg-slate-50">
                                Solo esenciales
                            </button>
                            <button type="button" onClick={() => choose(true)} className="min-h-[44px] rounded-xl border border-slate-300 px-6 text-sm font-semibold text-slate-800 hover:bg-slate-50">
                                Aceptar analítica
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

/** Botón de pie de página para volver a abrir las preferencias. */
export function CookieSettingsButton({ className = '' }: { className?: string }) {
    return (
        <button type="button" onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))} className={className}>
            Preferencias de cookies
        </button>
    )
}
