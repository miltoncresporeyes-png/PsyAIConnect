import { Metadata } from 'next'
import Link from 'next/link'
import { Header, Footer } from '@/components/layout'
import { PageContainer, PageHeader } from '@/components/layout/shell'

export const metadata: Metadata = {
    title: { absolute: 'Sobre PsyDoctor | Quiénes somos' },
    description:
        'PsyDoctor SpA conecta pacientes con psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud. Sin comisión por sesión.',
    alternates: { canonical: '/nosotros' },
}

export default function NosotrosPage() {
    return (
        <>
            <Header />
            <PageContainer>
                <PageHeader title="Sobre PsyDoctor" />
                <div className="prose prose-slate max-w-3xl space-y-4 pb-12 text-slate-700">
                    <p>
                        PsyDoctor SpA es una plataforma chilena de intermediación tecnológica que conecta a pacientes con psicólogos y
                        psiquiatras inscritos en el Registro de la Superintendencia de Salud.
                    </p>
                    <p>
                        El paciente no paga nada a la plataforma: el profesional cobra directamente y emite su boleta de honorarios.
                        PsyDoctor no cobra comisión por sesión; se financia con la suscripción de los profesionales.
                    </p>
                    <p>
                        PsyDoctor no es un prestador de servicios de salud: los profesionales son independientes y responsables de su
                        práctica. En caso de emergencia, llama a Salud Responde (600 360 7777).
                    </p>
                    <p>
                        <Link href="/contacto">Contacto</Link> · <Link href="/terminos">Términos de uso</Link> ·{' '}
                        <Link href="/privacidad">Política de privacidad</Link>
                    </p>
                </div>
            </PageContainer>
            <Footer />
        </>
    )
}
