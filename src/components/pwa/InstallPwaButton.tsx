'use client'

import { useEffect, useState } from 'react'
import { Download, Share, PlusSquare, X } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

/** iPhone/iPad sin la app instalada. Safari no emite `beforeinstallprompt`: hay que guiar con "Compartir → Agregar a inicio". */
export function isIosNotInstalled(): boolean {
    if (typeof window === 'undefined') return false
    const ua = window.navigator.userAgent
    const isIos = /iPad|iPhone|iPod/.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1)
    const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true
    return isIos && !standalone
}

/**
 * Botón "Instalar app".
 * - Android/escritorio: usa el aviso nativo del navegador (solo si se puede instalar y no está instalada).
 * - iPhone/iPad: abre instrucciones para agregar a la pantalla de inicio.
 */
export function InstallPwaButton({ className = '' }: { className?: string }) {
    const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null)
    const [ios, setIos] = useState(false)
    const [showIosHelp, setShowIosHelp] = useState(false)

    useEffect(() => {
        setIos(isIosNotInstalled())
        const onPrompt = (e: Event) => {
            e.preventDefault()
            setPromptEvent(e as BeforeInstallPromptEvent)
        }
        const onInstalled = () => setPromptEvent(null)
        window.addEventListener('beforeinstallprompt', onPrompt)
        window.addEventListener('appinstalled', onInstalled)
        return () => {
            window.removeEventListener('beforeinstallprompt', onPrompt)
            window.removeEventListener('appinstalled', onInstalled)
        }
    }, [])

    if (!promptEvent && !ios) return null

    return (
        <>
            <button
                type="button"
                onClick={async () => {
                    if (promptEvent) {
                        await promptEvent.prompt()
                        await promptEvent.userChoice
                        setPromptEvent(null)
                    } else {
                        setShowIosHelp(true)
                    }
                }}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm font-medium ${className}`}
            >
                <Download className="h-4 w-4" aria-hidden /> Instalar app
            </button>
            {showIosHelp && <IosInstallHelp onClose={() => setShowIosHelp(false)} />}
        </>
    )
}

/** Instrucciones para instalar en iPhone/iPad (Safari). */
export function IosInstallHelp({ onClose }: { onClose: () => void }) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [onClose])

    return (
        <div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-900/60 p-0 sm:items-center sm:p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="ios-install-title"
                className="w-full max-w-md rounded-t-2xl bg-white p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-lg sm:rounded-2xl sm:pb-6"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4">
                    <h2 id="ios-install-title" className="text-lg font-semibold text-slate-900">
                        Instala PsyDoctor en tu iPhone
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar"
                        className="-mr-2 -mt-2 inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                    >
                        <X className="h-5 w-5" aria-hidden />
                    </button>
                </div>
                <ol className="mt-4 space-y-4 text-sm text-slate-700">
                    <li className="flex items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 font-semibold text-primary-800">1</span>
                        <span className="pt-1">
                            Abre esta página en <strong>Safari</strong> y toca <strong>Compartir</strong>{' '}
                            <Share className="inline h-4 w-4 align-[-2px] text-primary-800" aria-label="ícono Compartir" />.
                        </span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 font-semibold text-primary-800">2</span>
                        <span className="pt-1">
                            Elige <strong>Agregar a inicio</strong>{' '}
                            <PlusSquare className="inline h-4 w-4 align-[-2px] text-primary-800" aria-hidden />.
                        </span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 font-semibold text-primary-800">3</span>
                        <span className="pt-1">Abre PsyDoctor desde el ícono en tu pantalla de inicio.</span>
                    </li>
                </ol>
                <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
                    Con la app instalada puedes recibir avisos de tus citas y mensajes (iOS 16.4 o superior).
                </p>
                <button type="button" onClick={onClose} className="btn-primary mt-6 w-full min-h-[44px]">
                    Entendido
                </button>
            </div>
        </div>
    )
}
