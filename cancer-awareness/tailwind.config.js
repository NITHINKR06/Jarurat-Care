/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Enable dark mode via class strategy
    theme: {
        extend: {
            colors: {
                primary: '#8E44AD',
                secondary: '#1ABC9C',
                accent: '#FD79A8',
                darkText: '#2D3436',
                lightText: '#F5F6FA',
                bgOffWhite: '#F0F3F7',
            },
            fontFamily: {
                sans: ['Outfit', 'Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
