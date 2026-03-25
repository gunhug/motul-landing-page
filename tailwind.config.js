/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        motul: {
          bg: '#FFF5F3',
          red: '#E63914',
          orange: '#EF6B42',
          dark: '#8B1A10',
          gradientStart: '#D94E28',
          gradientEnd: '#EF6B42'
        }
      }
    },
  },
  plugins: [],
}