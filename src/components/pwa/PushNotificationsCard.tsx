'use client'

import { useCallback, useEffect, useState } from 'react'
import { Bell, BellOff, Loader2 } from 'lucide-react'
import { IosInstallHelp, isIosNotInstalled } from '@/components/pwa/InstallPwaButton'

type State =
    | 'loading'
    | 'hidden' // el despliegue gradual aún no incluye esta cuenta
    | 'unsupported'
    | 'ios-install' // iPhone/iPad: requiere instalar la app primero
    | 'no-sw' // sin service worker (desarrollo o navegador sin soporte)
    | 'denied'
    | 'off'
    | 'on'

function urlBase64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
    const padding = '='.repeat((4 - (base64.length % 4)) % 4)
    const raw = atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'))
    const bytes = new Uint8Array(new ArrayBuffer(raw.length))
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
    return bytes
}

/** Tarjeta "Notificaciones en este dispositivo" (Mi cuenta). El permiso se pide solo al tocar el botón. */
export function PushNotificationsCard() {
    const [state, setState] = useState<State>('loading')
    const [publicKey, setPublicKey] = useState<string | null>(null)
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [showIosHelp, setShowIosHelp] = useState(false)

    const refresh = useCallback(async () => {
        try {
            const res = await fetch('/api/push', { cache: 'no-store' })
            const data = res.ok ? await res.json() : { enabled: false }
            if (!data.enabled || !data.publicKey) return setState('hidden')
            setPublicKey(data.publicKey)
            if (isIosNotInstalled()) return setState('ios-install')
            if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
                return setState('unsupported')
            }
            const registration = await navigator.serviceWorker.getRegistration()
            if (!registration) return setState('no-sw')
            if (Notification.permission === 'denied') return setState('denied')
            const subscription = await registration.pushManager.getSubscription()
            setState(subscription ? 'on' : 'off')
        } catch {
            setState('hidden')
        }
    }, [])

    useEffect(() => {
        void refresh()
    }, [refresh])

    const enable = async () => {
        if (!publicKey) return
        setBusy(true)
        setError(null)
        try {
            const permission = await Notification.requestPermission()
            if (permission !== 'granted') {
                setState(permission === 'denied' ? 'denied' : 'off')
                return
            }
            const registration = await navigator.serviceWorker.ready
            const subscription =
                (await registration.pushManager.getSubscription()) ||
                (await registration.pushManager.subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: urlBase64ToUint8Array(publicKey),
                }))
            const res = await fetch('/api/push', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(subscription.toJSON()),
            })
            if (!res.ok) throw new Error()
            setState('on')
        } catch {
            setError('No pudimos activar las notificaciones. Inténtalo de nuevo.')
        } finally {
            setBusy(false)
        }
    }

    const disable = async () => {
        setBusy(true)
        setError(null)
        try {
            const registration = await navigator.serviceWorker.ready
            const subscription = await registration.pushManager.getSubscription()
            if (subscription) {
                await fetch('/api/push', {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ endpoint: subscription.endpoint }),
                })
                await subscription.unsubscribe()
            }
            setState('off')
        } catch {
            setError('No pudimos desactivar las notificaciones. Inténtalo de nuevo.')
        } finally {
            setBusy(false)
        }
    }

    if (state === 'loading' || state === 'hidden') return null

    const descriptions: Record<Exclude<State, 'loading' | 'hidden'>, string> = {
        on: 'Recibes avisos de citas y mensajes en este dispositivo.',
        off: 'Recibe en este dispositivo los recordatorios de tus citas y avisos de mensajes nuevos.',
        denied: 'Bloqueaste las notificaciones para PsyDoctor. Puedes permitirlas en los ajustes del navegador o del teléfono.',
        unsupported: 'Este navegador no permite notificaciones. Seguirás recibiendo los avisos por correo.',
        'ios-install': 'En iPhone y iPad las notificaciones funcionan con la app instalada en la pantalla de inicio (iOS 16.4 o superior).',
        'no-sw': 'Las notificaciones estarán disponibles al abrir PsyDoctor desde la app o el sitio publicado.',
    }

    return (
        <div className="card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
                        {state === 'on' ? (
                            <Bell className="h-5 w-5 text-primary-800" aria-hidden />
                        ) : (
                            <BellOff className="h-5 w-5 text-slate-500" aria-hidden />
                        )}
                        Notificaciones en este dispositivo
                    </h2>
                    <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600">{descriptions[state]}</p>
                    <p className="mt-2 max-w-xl text-xs text-slate-500">
                        Los avisos no muestran nombres ni contenido de tus mensajes. El correo sigue llegando igual.
                    </p>
                    {error && (
                        <p role="alert" className="mt-2 text-sm text-red-700">
                            {error}
                        </p>
                    )}
                </div>
                {state === 'off' && (
                    <button type="button" onClick={enable} disabled={busy} className="btn-primary inline-flex min-h-[44px] shrink-0 items-center gap-2">
                        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Bell className="h-4 w-4" aria-hidden />}
                        Activar
                    </button>
                )}
                {state === 'on' && (
                    <button type="button" onClick={disable} disabled={busy} className="btn-secondary inline-flex min-h-[44px] shrink-0 items-center gap-2">
                        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <BellOff className="h-4 w-4" aria-hidden />}
                        Desactivar
                    </button>
                )}
                {state === 'ios-install' && (
                    <button type="button" onClick={() => setShowIosHelp(true)} className="btn-primary inline-flex min-h-[44px] shrink-0 items-center gap-2">
                        Cómo instalar
                    </button>
                )}
            </div>
            {showIosHelp && <IosInstallHelp onClose={() => setShowIosHelp(false)} />}
        </div>
    )
}
