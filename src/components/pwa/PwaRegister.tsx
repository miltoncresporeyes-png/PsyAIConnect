'use client'

import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'

const BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID || 'v1'

/**
 * Registra el service worker (solo en producción: en desarrollo interfiere con el HMR)
 * y avisa cuando hay una versión nueva esperando, en vez de cambiarla sin aviso.
 */
export function PwaRegister() {
    const [waiting, setWaiting] = useState<ServiceWorker | null>(null)

    useEffect(() => {
        if (process.env.NODE_ENV !== 'production') return
        if (!('serviceWorker' in navigator)) return

        let reloading = false
        const onControllerChange = () => {
            if (reloading) return
            reloading = true
            window.location.reload()
        }

        navigator.serviceWorker
            .register(`/sw.js?v=${encodeURIComponent(BUILD_ID)}`, { scope: '/', updateViaCache: 'none' })
            .then((registration) => {
                // Solo hay "actualización" si ya existía una versión controlando la página
                const offer = (worker: ServiceWorker | null) => {
                    if (worker && navigator.serviceWorker.controller) setWaiting(worker)
                }
                offer(registration.waiting)
                registration.addEventListener('updatefound', () => {
                    const installing = registration.installing
                    installing?.addEventListener('statechange', () => {
                        if (installing.state === 'installed') offer(installing)
                    })
                })
                navigator.serviceWorker.addEventListener('controllerchange', onControllerChange)
            })
            .catch(() => {
                /* sin service worker la app sigue funcionando como web normal */
            })

        return () => navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
    }, [])

    if (!waiting) return null

    return (
        <div
            role="status"
            className="fixed inset-x-4 top-4 z-[80] mx-auto flex max-w-md items-center gap-3 rounded-xl border border-primary-100 bg-white p-3 shadow-lg sm:left-auto sm:right-4"
        >
            <RefreshCw className="h-5 w-5 shrink-0 text-primary-800" aria-hidden />
            <p className="flex-1 text-sm text-slate-700">Hay una nueva versión de PsyDoctor.</p>
            <button
                type="button"
                onClick={() => waiting.postMessage({ type: 'SKIP_WAITING' })}
                className="btn-primary min-h-[44px] px-4 text-sm"
            >
                Actualizar
            </button>
        </div>
    )
}
