import { Metadata } from 'next'
import Link from 'next/link'
import { Check, Sparkles, Zap, Crown, HelpCircle } from 'lucide-react'
import { Header, Footer } from '@/components/layout'
import { BackButton } from '@/components/ui/BackButton'
import { PageContainer, PageHeader, CardGrid } from '@/components/layout/shell'
import { ANNUAL_MONTHS, PLANS, PLAN_ORDER, annualSavings, cyclePrice } from '@/lib/plans'
import { formatCLP } from '@/lib/format'
import { PlanCta } from '@/components/plans/PlanCta'

export const metadata: Metadata = {
    title: { absolute: 'Software y Agenda para Psicólogos en Chile | Planes | PsyDoctor' },
    description: 'Encuentra el plan de software médico, agenda online y ficha clínica digital ideal para tu consulta. Pruébalo gratis y agiliza la atención de tus pacientes.',
    alternates: {
        canonical: 'https://psydoctor.cl/planes',
    },
}

const planIcons = { STARTER: Zap, PRO: Sparkles, PREMIUM: Crown } as const

const plans = PLAN_ORDER.map((tier) => {
    const plan = PLANS[tier]
    return {
        name: plan.name,
        price: plan.priceLabel,
        period: plan.periodLabel,
        description: plan.description,
        icon: planIcons[tier],
        featured: tier === 'PRO',
        features: plan.features,
        cta: plan.cta,
        annual:
            tier === 'STARTER'
                ? null
                : {
                      price: `${formatCLP(cyclePrice(tier, ANNUAL_MONTHS))}`,
                      savings: `${formatCLP(annualSavings(tier))}`,
                  },
    }
})

export default function PlanesPage() {
    return (
        <>
            <Header />

            <PageContainer variant="white" size="wide" padding="lg">
                <BackButton href="/#para-profesionales" variant="chevron" className="mb-8" />

                {/* Header */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold uppercase tracking-wider mb-4 border border-teal-100 shadow-sm">
                        <Sparkles className="w-3.5 h-3.5" />
                        Potencia tu consulta clínica
                    </span>
                    <PageHeader
                        title="El software médico y agenda que tu consulta necesita"
                        description="Prueba gratis, simplifica tu administración y enfócate en el bienestar de tus pacientes. Sin contratos forzosos."
                        titleClassName="text-4xl md:text-5xl"
                    />
                </div>

                {/* Pricing Cards */}
                <CardGrid count={3} className="max-w-6xl mx-auto items-stretch mb-16">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative rounded-2xl p-8 transition-all duration-300 hover:shadow-lg flex flex-col justify-between h-full ${
                                plan.featured
                                    ? 'bg-teal-950 text-white shadow-lg shadow-teal-950/20 md:scale-[1.03] z-10 border border-teal-800'
                                    : 'bg-white border border-gray-200 shadow-sm'
                            }`}
                        >
                            {plan.featured && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                    <span className="bg-gradient-to-r from-teal-400 to-emerald-400 text-teal-950 text-xs font-extrabold px-6 py-2 rounded-full shadow-md uppercase tracking-wider">
                                        Recomendado
                                    </span>
                                </div>
                            )}

                            <div>
                                {/* Plan Icon & Name */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm ${
                                        plan.featured ? 'bg-white/10 text-teal-300' : 'bg-teal-50 text-teal-700'
                                    }`}>
                                        <plan.icon className="w-5.5 h-5.5" />
                                    </div>
                                    <span className={`text-2xl font-bold tracking-tight ${
                                        plan.featured ? 'text-white' : 'text-gray-950'
                                    }`}>
                                        {plan.name}
                                    </span>
                                </div>

                                {/* Price */}
                                <div className="mb-4">
                                    <span className={`text-5xl font-extrabold tracking-tight ${
                                        plan.featured ? 'text-white' : 'text-gray-900'
                                    }`}>
                                        {plan.price}
                                    </span>
                                    <span className={`text-sm font-medium ${
                                        plan.featured ? 'text-teal-200/80' : 'text-gray-500'
                                    }`}>
                                        {plan.period}
                                    </span>
                                </div>

                                {plan.annual && (
                                    <div className={`mb-4 rounded-xl px-3 py-2 text-xs ${
                                        plan.featured ? 'bg-white/10 text-teal-100' : 'bg-emerald-50 text-emerald-800'
                                    }`}>
                                        <span className="font-bold">Plan anual: {plan.annual.price} al año</span>
                                        <span className="block">12 meses pagando solo 10 · ahorras {plan.annual.savings}</span>
                                    </div>
                                )}

                                {/* Description */}
                                <p className={`text-sm mb-6 ${
                                    plan.featured ? 'text-teal-100/90' : 'text-gray-600'
                                }`}>
                                    {plan.description}
                                </p>

                                {/* Divider */}
                                <div className={`h-px mb-6 ${
                                    plan.featured ? 'bg-teal-800' : 'bg-gray-100'
                                }`} />

                                {/* Features */}
                                <ul className="space-y-4 mb-8 flex-1">
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-start gap-3">
                                            <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                                                plan.featured ? 'text-teal-400' : 'text-teal-600'
                                            }`} />
                                            <span className={`text-sm ${
                                                plan.featured ? 'text-teal-100/90' : 'text-gray-700'
                                            }`}>
                                                {feature.text}
                                                {feature.status === 'soon' && (
                                                    <span className={`ml-2 inline-block rounded-full px-2 py-0.5 text-xs font-bold uppercase tracking-wide align-middle ${
                                                        plan.featured ? 'bg-teal-800 text-teal-200' : 'bg-amber-100 text-amber-800'
                                                    }`}>
                                                        Próximamente
                                                    </span>
                                                )}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA Button */}
                            <PlanCta
                                guestHref={index === 0 ? "/registro?tipo=profesional&programa=fundador" : "/registro?tipo=profesional"}
                                guestLabel={plan.cta}
                                className={`w-full py-4 px-6 rounded-2xl font-semibold transition-all duration-200 text-center block text-sm active:scale-[0.98] ${
                                    plan.featured
                                        ? 'bg-teal-400 text-teal-950 hover:bg-teal-300 shadow-md shadow-teal-400/10'
                                        : 'bg-teal-700 hover:bg-teal-800 text-white shadow-sm'
                                }`}
                            />
                        </div>
                    ))}
                </CardGrid>

                {/* Third-party fees disclaimer */}
                <div className="max-w-4xl mx-auto -mt-8 mb-16 text-center">
                    <p className="text-xs text-gray-500">
                        Los costos de procesamiento de pagos de terceros pueden aplicar. Más detalles en los{' '}
                        <Link href="/fundadores" className="text-teal-700 font-medium underline hover:text-teal-800">
                            Términos del Programa Fundadores
                        </Link>
                        {' '}y en los{' '}
                        <Link href="/terminos" className="text-teal-700 font-medium underline hover:text-teal-800">
                            Términos de Uso
                        </Link>.
                    </p>
                </div>

                {/* Trust Banner */}
                <div className="mt-16 text-center max-w-4xl mx-auto">
                    <div className="inline-grid sm:grid-cols-3 gap-6 py-6 px-8 rounded-2xl bg-white border border-gray-100 shadow-sm mb-12 w-full">
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Privacidad y Leyes</h4>
                            <p className="text-sm font-semibold text-gray-700">Ley N° 20.584 y 19.628</p>
                        </div>
                        <div className="sm:border-x sm:border-gray-100">
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Cifrado de Notas</h4>
                            <p className="text-sm font-semibold text-gray-700">AES-256 en Reposo y Tránsito</p>
                        </div>
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Emisión Contable</h4>
                            <p className="text-sm font-semibold text-gray-700">
                                Integración con Boleta SII
                                <span className="ml-2 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold uppercase tracking-wide align-middle text-amber-800">
                                    Próximamente
                                </span>
                            </p>
                        </div>
                    </div>

                    {/* Interactive Help / Lead Generation */}
                    <div className="page-panel bg-gradient-to-br from-teal-50 to-emerald-50/20 border border-teal-100/50 p-8 rounded-2xl max-w-2xl mx-auto shadow-sm">
                        <HelpCircle className="w-10 h-10 text-teal-600 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            ¿Tienes consultas o necesitas un plan a medida?
                        </h2>
                        <p className="text-gray-600 mb-6 text-sm">
                            Resuelve tus dudas en tiempo real y recibe asistencia personalizada con un ejecutivo especializado de PsyDoctor.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <PlanCta
                                guestHref="/registro?tipo=profesional"
                                guestLabel="Comenzar periodo gratis"
                                className="px-6 py-3 bg-teal-800 hover:bg-teal-900 text-white font-semibold rounded-2xl text-sm transition-all active:scale-[0.98] shadow-sm"
                            />
                            <a
                                href="https://wa.me/56983414730?text=Hola%2C+tengo+dudas+sobre+los+planes+de+PsyDoctor+y+me+gustaría+recibir+asesoría+comercial."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-semibold rounded-2xl text-sm transition-all active:scale-[0.98] shadow-sm flex items-center justify-center gap-2"
                            >
                                Hablar con Ejecutivo
                            </a>
                        </div>
                    </div>
                </div>
            </PageContainer>

            <Footer />
        </>
    )
}