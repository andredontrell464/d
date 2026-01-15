/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sace-red-bright': '#d12e2e',
        'sace-border': '#1a1a1a',
      },
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'outfit': ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'sace-logo': '0 0 30px rgba(209, 46, 46, 0.4)',
        'sace-red': '0 0 20px rgba(209, 46, 46, 0.5)',
      },
    },
  },
  plugins: [],
}
