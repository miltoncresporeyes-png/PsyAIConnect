'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { PaymentMethods } from '@/components/ui/PaymentMethods'
import { Logo } from './Logo'
import { CookieSettingsButton } from '@/components/privacy/CookieConsent'
import { useBetaWaitlist } from '@/lib/hooks/useBetaWaitlist'

export function Footer() {
    const { message, handleSubmit, email, setEmail, isSubmitting } = useBetaWaitlist()

    const footerLinks = {
        producto: [
            { name: 'Buscar Profesional', href: '/buscar' },
            { name: 'Unirme como Profesional Fundador', href: '/registro?tipo=profesional' },
            { name: 'Planes', href: '/planes' },
        ],
        recursos: [
            { name: 'Orientador de bienestar', href: '/orientador' },
            { name: 'Para profesionales', href: '/profesionales' },
            { name: 'Preguntas Frecuentes', href: '/faq' },
            { name: 'Soporte y feedback', href: '/soporte' },
            { name: 'Sobre PsyDoctor', href: '/nosotros' },
            { name: 'Contacto', href: '/contacto' },
            { name: 'Cómo Funciona', href: '/#como-funciona' },
            { name: 'Psicólogo con Fonasa', href: '/psicologo-con/fonasa' },
            { name: 'Psicólogo para ansiedad', href: '/psicologo-online/ansiedad' },
        ],
        legal: [
            { name: 'Términos de Uso', href: '/terminos' },
            { name: 'Política de Privacidad', href: '/privacidad' },
            { name: 'Programa Fundadores', href: '/fundadores' },
        ],
    }

    return (
        <footer className="bg-gray-900 text-gray-300 border-t border-white/5">
            <div className="container-wide py-10 md:py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 lg:gap-10">
                    {/* Brand */}
                    <div className="col-span-1 sm:col-span-2 md:col-span-1">
                        <div className="mb-4">
                            <Logo variant="full" size={36} tone="dark" />
                        </div>
                        <p className="text-sm text-gray-400 mb-4">
                            Conectamos pacientes con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud.
                        </p>
                        <p className="text-xs text-gray-500">
                            © {new Date().getFullYear()} PsyDoctor SpA. Todos los derechos reservados.
                        </p>
                    </div>

                    {/* Producto */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Producto</h4>
                        <ul className="space-y-0 md:space-y-1">
                            {footerLinks.producto.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-teal-400 md:min-h-8">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Recursos */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Recursos</h4>
                        <ul className="space-y-0 md:space-y-1">
                            {footerLinks.recursos.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-teal-400 md:min-h-8">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Legal</h4>
                        <ul className="space-y-0 md:space-y-1">
                            {footerLinks.legal.map((link) => (
                                <li key={link.name}>
                                    <Link href={link.href} className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-teal-400 md:min-h-8">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <CookieSettingsButton className="inline-flex min-h-11 items-center text-sm transition-colors hover:text-teal-400 md:min-h-8" />
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter & Payment Methods */}
                    <div className="col-span-1 sm:col-span-2 md:col-span-1 flex flex-col justify-between">
                        <div>
                            <h4 className="font-semibold text-white mb-2 text-sm">Novedades y bienestar</h4>
                            <p className="text-xs text-gray-400 mb-3">Recibe orientación y artículos sobre salud mental sin spam.</p>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="tu@correo.cl"
                                    required
                                    className="min-h-11 w-full rounded-lg border border-gray-700 bg-gray-800 px-4 text-sm text-white placeholder-gray-500 outline-none focus:border-teal-500 md:min-h-10"
                                />
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="min-h-11 w-full rounded-lg bg-teal-800 px-4 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60 md:min-h-10"
                                >
                                    {isSubmitting ? 'Enviando...' : 'Suscribirme'}
                                </button>
                                {message && (
                                    <p className={`text-xs mt-1 ${message.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {message.text}
                                    </p>
                                )}
                            </form>
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-800">
                            <PaymentMethods />
                        </div>
                    </div>
                </div>

                {/* Legal Disclaimer */}
                <div className="mt-8 pt-6 border-t border-gray-800">
                    <p className="text-xs text-gray-500 text-center max-w-3xl mx-auto">
                        PsyDoctor SpA es una plataforma de intermediación tecnológica, no un prestador de servicios de salud. Los profesionales son independientes y responsables de su práctica. En caso de emergencia, llama al{' '}
                        <strong className="text-gray-400">600 360 7777</strong> (Salud Responde, 24/7) o acude a urgencias.
                    </p>
                </div>
            </div>
        </footer>
    )
}
