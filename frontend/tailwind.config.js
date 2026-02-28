/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0a0c',
                card: '#16161a',
                accent: {
                    light: '#a78bfa',
                    DEFAULT: '#8b5cf6',
                    dark: '#7c3aed',
                },
                success: '#10b981',
                warning: '#f59e0b',
                danger: '#ef4444',
                info: '#3b82f6',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'premium-bg': 'linear-gradient(135deg, #0a0a0c 0%, #1a1a2e 100%)',
            }
        },
    },
    plugins: [],
}

