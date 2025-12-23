/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#ffffff',
                surface: '#f8f8f8',
                foreground: '#000000',
                primary: '#000000', // Black as primary luxury color
                secondary: '#333333',
                accent: '#000000',
                // Product specific
                vitx: '#F97316', // Orange-500
                enerx: '#84CC16', // Lime-500
                slimx: '#EF4444', // Red-500
                focusx: '#06B6D4', // Cyan-500
                gutx: '#10B981', // Emerald-500
                cardiox: '#EC4899', // Pink-500
            },
            fontFamily: {
                sans: ['Outfit', 'sans-serif'],
            },
            fontSize: {
                '9xl': ['8rem', { lineHeight: '1' }],
                '10xl': ['10rem', { lineHeight: '1' }],
                '11xl': ['12rem', { lineHeight: '0.9' }],
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'spin-slow': 'spin 20s linear infinite',
                'grain': 'grain 8s steps(10) infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                grain: {
                    '0%, 100%': { transform: 'translate(0, 0)' },
                    '10%': { transform: 'translate(-5%, -10%)' },
                    '20%': { transform: 'translate(-15%, 5%)' },
                    '30%': { transform: 'translate(7%, -25%)' },
                    '40%': { transform: 'translate(-5%, 25%)' },
                    '50%': { transform: 'translate(-15%, 10%)' },
                    '60%': { transform: 'translate(15%, 0%)' },
                    '70%': { transform: 'translate(0%, 15%)' },
                    '80%': { transform: 'translate(3%, 35%)' },
                    '90%': { transform: 'translate(-10%, 10%)' },
                }
            }
        },
    },
    plugins: [],
}
