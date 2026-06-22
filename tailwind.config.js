/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'midnight': '#050505',
        'charcoal': '#111111',
        'cream': '#F5F2EA',
        'ivory': '#FAFAFA',
        'gold': '#D4AF37',
        'dark-gold': '#9E7E39',
        'champagne': '#F2D38A',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
