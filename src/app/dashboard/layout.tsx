import type { Metadata } from 'next'
import { NO_INDEX } from '@/lib/metadata'
import InactivityTimeoutGuard from '@/components/dashboard/InactivityTimeoutGuard'
import FeedbackWidget from '@/components/support/FeedbackWidget'
import { MobileDashboardNav } from '@/components/dashboard/MobileDashboardNav'

export const metadata: Metadata = {
    title: 'Mi Panel',
    ...NO_INDEX,
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <InactivityTimeoutGuard />
            {/* Espacio para la barra inferior en móvil (incluye el área segura del iPhone) */}
            <div className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">{children}</div>
            <FeedbackWidget />
            <MobileDashboardNav />
        </>
    )
}