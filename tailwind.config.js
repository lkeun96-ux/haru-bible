/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                paper: '#F5F5F0',
                'deep-green': '#2F4F4F',
                'soft-blue': '#B0C4DE',
                'text-main': '#333333',
                'text-muted': '#666666',
            },
            fontFamily: {
                serif: ['"Gowun Batang"', '"Song Myung"', 'serif'],
                sans: ['"Pretendard"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
