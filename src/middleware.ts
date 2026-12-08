import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'
import createMiddleware from 'next-intl/middleware'
import { routing } from '@/i18n/routing'
import { MARKDOWN_PATHS } from '@/lib/agentContent'

const intlMiddleware = createMiddleware(routing)

const adminRoutes = ['/admin']
const supportedLocales = new Set(['es', 'en', 'fr', 'pt'])

function applySecurityHeaders(response: NextResponse) {
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    response.headers.set('X-XSS-Protection', '1; mode=block')
    response.headers.set('Cross-Origin-Opener-Policy', 'same-origin-allow-popups')
    response.headers.set('Cross-Origin-Resource-Policy', 'same-origin')
    response.headers.set(
        'Permissions-Policy',
        'camera=(self), microphone=(self), geolocation=(), payment=(self "https://www.flow.cl" "https://sandbox.flow.cl")'
    )

    if (process.env.NODE_ENV === 'production') {
        // HSTS (2 years, include subdomains, preload)
        response.headers.set(
            'Strict-Transport-Security',
            'max-age=63072000; includeSubDomains; preload'
        )
        response.headers.set(
            'Content-Security-Policy',
            "default-src 'self'; " +
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com; " +
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
            "font-src 'self' https://fonts.gstatic.com data:; " +
            "img-src 'self' data: https: blob: https://www.google-analytics.com; " +
            "connect-src 'self' https: wss: https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; " +
            "frame-src 'self' https://www.flow.cl https://sandbox.flow.cl; " +
            "form-action 'self' https://www.flow.cl https://sandbox.flow.cl; " +
            "base-uri 'self'; " +
            "object-src 'none'; " +
            "frame-ancestors 'none';"
        )
    }

    return response
}

const isDev = process.env.NODE_ENV === 'development'
function log(...args: unknown[]) {
    if (isDev) console.log(...args)
}

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl
    log(`[Middleware] Incoming request for: ${pathname}`)

    // ── API de administracion: solo con sesion de ADMIN (segunda barrera; cada ruta tambien valida) ──
    if (pathname.startsWith('/api/admin')) {
        // La exportacion de lista de espera tambien admite un token de servicio por cabecera
        // (ADMIN_EXPORT_TOKEN): ahi la validacion la hace la propia ruta.
        if (pathname === '/api/admin/export-waitlist' && request.headers.get('authorization')) {
            return NextResponse.next()
        }
        const apiToken = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
        if (!apiToken || apiToken.mfa === false) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }
        if (apiToken.role !== 'ADMIN') {
            return NextResponse.json({ error: 'Acceso denegado' }, { status: 403 })
        }
        return NextResponse.next()
    }

    // ── Markdown para agentes: `Accept: text/markdown` en páginas públicas conocidas ──
    if (
        request.method === 'GET' &&
        (request.headers.get('accept') || '').includes('text/markdown') &&
        MARKDOWN_PATHS.includes(pathname)
    ) {
        const url = request.nextUrl.clone()
        url.pathname = '/api/markdown'
        url.search = `?path=${encodeURIComponent(pathname)}`
        return NextResponse.rewrite(url)
    }

    // ── 0. Rewrite locale-prefixed paths to base routes when needed ─────────
    const localeMatch = pathname.match(/^\/(en|fr|pt)(\/.*)?$/)
    if (localeMatch) {
        const locale = localeMatch[1]
        const restPath = localeMatch[2] || '/'
        const shouldStayLocalizedRoute = restPath === '/' || restPath.startsWith('/debug')

        if (!shouldStayLocalizedRoute) {
            const redirectUrl = request.nextUrl.clone()
            redirectUrl.pathname = restPath
            log(`[Middleware] Section 0: Redirecting from ${pathname} to ${redirectUrl.pathname}`)

            const redirectResponse = NextResponse.redirect(redirectUrl)
            redirectResponse.cookies.set('NEXT_LOCALE', locale, { path: '/' })
            return applySecurityHeaders(redirectResponse)
        }
    }

    // ── 0b. Segundo paso (OTP) pendiente: solo se permite la pantalla del codigo ──
    const mfaAllowed = pathname.startsWith('/verificar-2fa') || pathname.startsWith('/login')
    if (!mfaAllowed) {
        const mfaToken = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
        if (mfaToken && mfaToken.mfa === false) {
            const url = new URL('/verificar-2fa', request.url)
            if (pathname !== '/') url.searchParams.set('next', pathname)
            return NextResponse.redirect(url)
        }
    }

    // ── 1. Admin auth guard (before i18n processing) ─────────────
    const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route))

    if (isAdminRoute) {
        const token = await getToken({
            req: request,
            secret: process.env.NEXTAUTH_SECRET,
        })

        if (!token) {
            const loginUrl = new URL('/login', request.url)
            loginUrl.searchParams.set('callbackUrl', pathname)
            log(`[Middleware] Admin Guard: Redirecting to login: ${loginUrl.toString()}`)
            return NextResponse.redirect(loginUrl)
        }

        if (token.role !== 'ADMIN') {
            log(`[Middleware] Admin Guard: Redirecting to 403`)
            return NextResponse.redirect(new URL('/403', request.url))
        }
    }

    // ── 2. i18n locale detection solo en rutas localizadas ────────
    const isLocalizedRoot = pathname === '/' || /^\/(es|en|fr|pt)(\/|$)/.test(pathname)
    const isLocalizedDebug = /^\/(es|en|fr|pt)\/debug(\/|$)/.test(pathname)

    if (isLocalizedRoot || isLocalizedDebug) {
        const response = intlMiddleware(request)
        log(`[Middleware] Section 2 response: status=${response.status}, location=${response.headers.get('location')}, x-middleware-rewrite=${response.headers.get('x-middleware-rewrite')}`)
        const locationHeader = response.headers.get('location')
        if (locationHeader) {
            log(`[Middleware] Section 2: intlMiddleware redirecting to ${locationHeader}`)
        } else {
            log(`[Middleware] Section 2: intlMiddleware processing route without redirect`)
        }
        return applySecurityHeaders(response)
    }

    const requestHeaders = new Headers(request.headers)
    const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value

    if (cookieLocale && supportedLocales.has(cookieLocale)) {
        requestHeaders.set('x-next-intl-locale', cookieLocale)
    }

    const passthrough = NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    })

    log(`[Middleware] Passthrough for: ${pathname}`)
    return applySecurityHeaders(passthrough)
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*$).*)',
        '/api/admin/:path*',
    ],
}
