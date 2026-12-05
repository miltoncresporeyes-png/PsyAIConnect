import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Buscar Psicólogos y Psiquiatras en Chile | PsyDoctor',
    description:
        'Encuentra psicólogos y psiquiatras inscritos en el Registro de la Superintendencia de Salud: precios claros y boleta de honorarios del profesional, que puedes presentar a tu Isapre o seguro.',
    alternates: {
        canonical: '/buscar',
    },
}

export default function BuscarLayout({ children }: { children: React.ReactNode }) {
    return children
}
