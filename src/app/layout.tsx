import type { Metadata, Viewport } from 'next'
import { PLANS } from '@/lib/plans'
import './globals.css'
import { CrisisBanner, WhatsAppAssistant } from '@/components/layout'
import { Providers } from '@/components/providers/Providers'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import Script from 'next/script'
import { PwaRegister } from '@/components/pwa/PwaRegister'
import { CookieConsent } from '@/components/privacy/CookieConsent'

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    // Necesario para env(safe-area-inset-*) en iPhone (barra inferior sobre el indicador de inicio)
    viewportFit: 'cover',
    themeColor: '#0d9488',
}

export const metadata: Metadata = {
    applicationName: 'PsyDoctor',
    appleWebApp: { capable: true, title: 'PsyDoctor', statusBarStyle: 'default' },
    icons: { apple: '/icons/apple-touch-icon.png' },
    title: {
        default: 'PsyDoctor | Psicólogos y psiquiatras online en Chile',
        template: '%s | PsyDoctor',
    },
    description: 'Plataforma chilena para conectar con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud. Atención online, precios claros y boleta de honorarios del profesional. Reserva sin costo de plataforma.',
    keywords: [
        // Búsquedas principales
        'psicólogo Chile',
        'psicólogo online',
        'psicólogo online Chile',
        'salud mental Chile',
        'terapia online',
        'psiquiatra Chile',
        'psiquiatra online Chile',
        'atención psicológica',
        'buscar psicólogo',
        'agenda psicólogo',
        'psicología clínica',
        'salud mental accesible',
        // Por ciudad
        'psicólogo Santiago',
        'psicólogo Santiago online',
        'psiquiatra Santiago',
        'terapia psicológica Santiago',
        'psicólogo Valparaíso',
        'psicólogo Concepción',
        // Cobertura previsional y reembolso
        'reembolso psicólogo Isapre',
        'boleta honorarios psicólogo',
        'psicólogo seguro complementario',
        // Reserva y plataforma
        'reservar hora psicólogo',
        'agenda online psicólogo',
        'directorio psicólogos Chile',
        'psicólogos Registro Superintendencia de Salud',
        'plataforma salud mental Chile',
        'precios transparentes psicólogo',
        // Tipos de terapia
        'terapia cognitivo conductual Chile',
        'terapia de pareja Chile',
        'psicólogo adolescentes Chile',
        'psicólogo infantil Chile',
        // Condiciones (long-tail)
        'psicólogo ansiedad Chile',
        'psicólogo depresión Chile',
        'apoyo psicológico online',
        'psicólogo duelo Chile',
        'psicólogo estrés laboral',
        // Profesionales
        'plataforma para psicólogos Chile',
        'gestión agenda psicólogo online',
        'boleta electrónica psicólogo',
        // Internacional
        'psychologist Chile',
        'mental health Chile',
        'online therapy Chile',
        'online psychologist Chile',
    ],
    authors: [{ name: 'PsyDoctor SpA', url: 'https://psydoctor.cl' }],
    creator: 'PsyDoctor SpA',
    publisher: 'PsyDoctor SpA',
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    metadataBase: new URL('https://psydoctor.cl'),
    openGraph: {
        title: 'PsyDoctor | Psicólogos y psiquiatras online en Chile',
        description: 'Plataforma chilena para conectar con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud. Atención online, precios claros y boleta de honorarios del profesional. Reserva sin costo de plataforma.',
        url: 'https://psydoctor.cl',
        siteName: 'PsyDoctor',
        locale: 'es_CL',
        type: 'website',
        images: [
            {
                url: '/images/og-homepage.png',
                width: 1200,
                height: 630,
                alt: 'PsyDoctor: psicólogos y psiquiatras inscritos en el Registro',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'PsyDoctor | Psicólogo online en Chile',
        description: 'Plataforma chilena para conectar con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud. Atención online, precios claros y boleta de honorarios del profesional. Reserva sin costo de plataforma.',
        images: ['/images/og-homepage.png'],
        site: '@psydoctor_cl',
        creator: '@psydoctor_cl',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    category: 'health',
    alternates: {
        canonical: '/',
        languages: {
            'es-CL': '/',
            en: '/en',
            fr: '/fr',
            pt: '/pt',
        },
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
        ? {
            verification: {
                google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
            },
        }
        : {}),
}

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const locale = await getLocale()
    const messages = await getMessages()
    const htmlLang = locale === 'es' ? 'es-CL' : locale
    return (
        <html lang={htmlLang}>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
            </head>
            <body className="min-h-screen bg-white antialiased">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@graph': [
                                {
                                    '@type': 'MedicalOrganization',
                                    '@id': 'https://psydoctor.cl/#organization',
                                    name: 'PsyDoctor',
                                    legalName: 'PsyDoctor SpA',
                                    description:
                                        'Plataforma de intermediación tecnológica para salud mental en Chile. Conecta pacientes con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud, con boleta de honorarios del profesional.',
                                    url: 'https://psydoctor.cl',
                                    logo: 'https://psydoctor.cl/icon.svg',
                                    image: 'https://psydoctor.cl/images/hero-illustration.png',
                                    telephone: '+56983414730',
                                    email: 'contacto@psydoctor.cl',
                                    priceRange: '$$',
                                    currenciesAccepted: 'CLP',
                                    paymentAccepted: 'Tarjeta de crédito, transferencia, boleta electrónica',
                                    medicalSpecialty: ['Psychiatry', 'MentalHealth', 'Psychology'],
                                    availableService: [
                                        { '@type': 'MedicalTherapy', name: 'Terapia psicológica online', url: 'https://psydoctor.cl/buscar' },
                                        { '@type': 'MedicalTherapy', name: 'Consulta psiquiátrica online', url: 'https://psydoctor.cl/buscar' },
                                        { '@type': 'MedicalTherapy', name: 'Terapia cognitivo conductual (TCC)', url: 'https://psydoctor.cl/buscar' },
                                        { '@type': 'MedicalTherapy', name: 'Terapia de pareja', url: 'https://psydoctor.cl/buscar' },
                                    ],
                                    address: {
                                        '@type': 'PostalAddress',
                                        addressCountry: 'CL',
                                        addressLocality: 'Santiago',
                                        addressRegion: 'Región Metropolitana',
                                    },
                                    geo: {
                                        '@type': 'GeoCoordinates',
                                        latitude: -33.4489,
                                        longitude: -70.6693,
                                    },
                                    openingHoursSpecification: [{
                                        '@type': 'OpeningHoursSpecification',
                                        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                                        opens: '09:00',
                                        closes: '18:00',
                                    }],
                                    areaServed: {
                                        '@type': 'Country',
                                        name: 'Chile',
                                    },
                                    contactPoint: [{
                                        '@type': 'ContactPoint',
                                        contactType: 'customer support',
                                        telephone: '+56983414730',
                                        email: 'contacto@psydoctor.cl',
                                        areaServed: 'CL',
                                        availableLanguage: ['es', 'en', 'pt'],
                                    }],
                                    sameAs: [
                                        'https://www.instagram.com/psydoctor_cl',
                                        'https://www.linkedin.com/company/psydoctor',
                                    ],
                                },
                                {
                                    '@type': 'Organization',
                                    '@id': 'https://psydoctor.cl/#company',
                                    name: 'PsyDoctor SpA',
                                    alternateName: 'PsyDoctor',
                                    url: 'https://psydoctor.cl',
                                    logo: 'https://psydoctor.cl/icon.svg',
                                    email: 'contacto@psydoctor.cl',
                                    telephone: '+56983414730',
                                    address: { '@type': 'PostalAddress', addressCountry: 'CL', addressLocality: 'Santiago' },
                                    contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'contacto@psydoctor.cl', availableLanguage: 'es' },
                                    sameAs: ['https://www.instagram.com/psydoctor_cl', 'https://www.linkedin.com/company/psydoctor'],
                                },
                                {
                                    '@type': 'Service',
                                    '@id': 'https://psydoctor.cl/#service-pacientes',
                                    name: 'Reserva de horas con psicólogos y psiquiatras',
                                    serviceType: 'Marketplace de salud mental',
                                    provider: { '@id': 'https://psydoctor.cl/#company' },
                                    areaServed: { '@type': 'Country', name: 'Chile' },
                                    offers: { '@type': 'Offer', price: '0', priceCurrency: 'CLP', description: 'Sin costo para el paciente; el profesional cobra directo.' },
                                },
                                {
                                    '@type': 'Service',
                                    '@id': 'https://psydoctor.cl/#service-profesionales',
                                    name: 'Suscripción para profesionales de salud mental',
                                    serviceType: 'Software de agenda y ficha clínica',
                                    provider: { '@id': 'https://psydoctor.cl/#company' },
                                    areaServed: { '@type': 'Country', name: 'Chile' },
                                    url: 'https://psydoctor.cl/planes',
                                    hasOfferCatalog: {
                                        '@type': 'OfferCatalog',
                                        name: 'Planes',
                                        itemListElement: [
                                            { '@type': 'Offer', name: 'Plan Pro', price: String(PLANS.PRO.monthlyPrice), priceCurrency: 'CLP' },
                                            { '@type': 'Offer', name: 'Plan Premium', price: String(PLANS.PREMIUM.monthlyPrice), priceCurrency: 'CLP' },
                                        ],
                                    },
                                },
                                {
                                    '@type': 'WebPage',
                                    '@id': 'https://psydoctor.cl/#webpage',
                                    url: 'https://psydoctor.cl',
                                    name: 'PsyDoctor — Psicólogos y psiquiatras en Chile',
                                    isPartOf: { '@id': 'https://psydoctor.cl/#website' },
                                    about: { '@id': 'https://psydoctor.cl/#company' },
                                    inLanguage: 'es-CL',
                                },
                                {
                                    '@type': 'WebSite',
                                    '@id': 'https://psydoctor.cl/#website',
                                    name: 'PsyDoctor',
                                    url: 'https://psydoctor.cl',
                                    inLanguage: 'es-CL',
                                    publisher: { '@id': 'https://psydoctor.cl/#organization' },
                                    potentialAction: {
                                        '@type': 'SearchAction',
                                        target: {
                                            '@type': 'EntryPoint',
                                            urlTemplate: 'https://psydoctor.cl/buscar?q={search_term_string}',
                                        },
                                        'query-input': 'required name=search_term_string',
                                    },
                                },
                            ],
                        }),
                    }}
                />
                <NextIntlClientProvider messages={messages}>
                    <PwaRegister />
                    <CookieConsent />
                    <Providers>
                        <main className="w-full max-w-full min-w-0">{children}</main>
                        <WhatsAppAssistant />
                    </Providers>
                </NextIntlClientProvider>
            </body>
        </html>
    )
}
