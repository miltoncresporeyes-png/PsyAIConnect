import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Brand colors - Institutional, serious, trustworthy
                // --- Sistema de diseño PsyDoctor ---
                // Marca = teal (coincide con el color del tema PWA y con el uso real en pantallas).
                // Acción principal: primary-800 (hover primary-900). Foco/acento: primary-600.
                primary: colors.teal,
                secondary: {
                    50: '#FDFBF7',  // Cream background
                    100: '#F5F1EB', // Beige warm
                    200: '#E8E2D9',
                    300: '#D4CBC0',
                    400: '#B8AA9A',
                    500: '#9C8B79',
                    600: '#857261',
                    700: '#6E5D50',
                    800: '#5C4E44',
                    900: '#4D423A',
                    950: '#2D251F',
                },
                accent: {
                    50: '#f4f6f8',
                    100: '#e3e8ed',
                    200: '#cad4de',
                    300: '#a5b5c6',
                    400: '#7991a9',
                    500: '#5a758f',
                    600: '#475e77',
                    700: '#3d4f62',
                    800: '#364453',
                    900: '#2D3E50', // Night blue accent
                    950: '#1d2833',
                },
                // Neutros: una sola familia (slate). "gray" se mantiene como alias para no romper clases existentes.
                gray: colors.slate,
                // Éxito: emerald. "green" es alias.
                green: colors.emerald,
                // Semantic colors
                crisis: {
                    light: '#fef2f2',
                    DEFAULT: '#dc2626',
                    dark: '#991b1b',
                },
                // Landing v2 Sobria
                niebla: 'var(--color-niebla)',
                tinta: 'var(--color-tinta)',
                pino: {
                    DEFAULT: 'var(--color-pino)',
                    hover: 'var(--color-pino-hover)',
                },
                bruma: 'var(--color-bruma)',
                ambar: {
                    DEFAULT: 'var(--color-ambar)',
                    hover: 'var(--color-ambar-hover)',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                heading: ['Outfit', 'system-ui', 'sans-serif'],
                serifWarm: ['var(--font-serif-warm)'],
                'serif-warm': ['var(--font-serif-warm)'],
                sansClean: ['var(--font-sans-clean)'],
                'sans-clean': ['var(--font-sans-clean)'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.7' },
                },
            },
            backgroundImage: {
                'gradient-hero': 'linear-gradient(to bottom right, var(--tw-gradient-stops))',
                'gradient-emerald': 'linear-gradient(to bottom right, rgb(236, 253, 245), rgb(204, 251, 241))',
                'gradient-teal': 'linear-gradient(to bottom right, rgb(240, 253, 250), rgb(204, 251, 241))',
                'gradient-indigo': 'linear-gradient(to bottom right, rgb(239, 246, 255), rgb(224, 231, 255))',
                'gradient-blue': 'linear-gradient(to bottom right, rgb(239, 246, 255), rgb(224, 231, 255))',
                'gradient-purple': 'linear-gradient(to bottom right, rgb(250, 245, 255), rgb(237, 233, 254))',
                'radial-subtle': 'radial-gradient(ellipse at top, var(--tw-gradient-stops))',
            },
        },
    },
    plugins: [],
}

export default config
