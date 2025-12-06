/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'selector',
    theme: {
        extend: {
            colors: {
                primary: '#2c3e50',
                secondary: '#34495e',
                accent: '#3498db',
                success: '#27ae60',
                warning: '#f39c12',
                bgLight: '#ecf0f1',
            },
            fontFamily: {
                sans: ['"Segoe UI"', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
