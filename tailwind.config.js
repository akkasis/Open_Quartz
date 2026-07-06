/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: '#202622',
        stonewhite: '#fffaf1',
        brass: '#b59a62',
        moss: '#596d62',
      },
      boxShadow: {
        slab: '0 35px 120px rgba(32, 38, 34, 0.22)',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
