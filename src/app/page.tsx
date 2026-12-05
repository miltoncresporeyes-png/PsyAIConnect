import type { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { HeroSection } from '@/components/landing/HeroSection'
import { AdministrativeValueSection } from '@/components/landing/AdministrativeValueSection'
import { DifferentiationSection } from '@/components/landing/DifferentiationSection'
import { FoundersSection } from '@/components/landing/FoundersSection'
import { VerificationSection } from '@/components/landing/VerificationSection'
import { PricingGuidanceSection } from '@/components/landing/PricingGuidanceSection'
import { HowItWorksSection } from '@/components/landing/HowItWorksSection'
import { ForProfessionalsSection } from '@/components/landing/ForProfessionalsSection'
import { CTASection } from '@/components/landing/CTASection'
import { UnifiedFAQSection } from '@/components/landing/FAQSection'
import { ProfessionalDirectory } from '@/components/directory/ProfessionalDirectory'
import WaitlistLandingPage from '@/components/waitlist/WaitlistLandingPage'

export const metadata: Metadata = {
    title: { absolute: 'PsyDoctor | Psicólogos y psiquiatras online en Chile' },
    description: 'Plataforma chilena para conectar con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud. Atención online, precios claros y boleta de honorarios del profesional. Reserva sin costo de plataforma.',
    openGraph: {
        title: 'PsyDoctor | Psicólogos y psiquiatras online en Chile',
        description: 'Plataforma chilena para conectar con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud. Atención online, precios claros y boleta de honorarios del profesional. Reserva sin costo de plataforma.',
    },
    twitter: {
        title: 'PsyDoctor | Psicólogo online en Chile',
        description: 'Plataforma chilena para conectar con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud. Atención online, precios claros y boleta de honorarios del profesional. Reserva sin costo de plataforma.',
    },
    alternates: {
        canonical: 'https://psydoctor.cl',
        languages: {
            'es-CL': 'https://psydoctor.cl',
            en: 'https://psydoctor.cl/en',
            fr: 'https://psydoctor.cl/fr',
            pt: 'https://psydoctor.cl/pt',
            'x-default': 'https://psydoctor.cl',
        },
    },
}

export default function HomePage() {
    if (process.env.WAITLIST_MODE === 'true') {
        return <WaitlistLandingPage />
    }

    return (
        <>
            <Header />

            <HeroSection />

            <AdministrativeValueSection />

            <DifferentiationSection />

            <FoundersSection />

            <VerificationSection />

            <PricingGuidanceSection />

            <HowItWorksSection />

            <ForProfessionalsSection />

            <section id="faq" className="py-16 md:py-20 bg-slate-50">
                <div className="container-wide">
                    <UnifiedFAQSection />
                </div>
            </section>

            <ProfessionalDirectory limit={12} />

            <CTASection />

            <Footer />
        </>
    )
}
