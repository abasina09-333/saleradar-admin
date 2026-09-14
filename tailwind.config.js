/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#15803d',
          600: '#166534',
          700: '#0E4D34', // Pakistani Emerald Green
          800: '#073322',
          900: '#042116',
        },
        saleRed: {
          50: '#fff1f2',
          100: '#ffe4e6',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#E53935',
        },
        gold: {
          500: '#C5A059',
          600: '#B08D46',
        }
      }
    },
  },
  plugins: [],
}
