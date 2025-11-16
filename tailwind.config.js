/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ok_gold: '#F9D65C',
        ok_gold2: '#CFAE40',
        ok_bg: '#070707',
        ok_muted: '#9aa3ad',
        ok_accent: '#00e3ff'
      },
      fontFamily: {
        sora: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui'],
        inter: ['Inter','ui-sans-serif','system-ui']
      }
    },
  },
  plugins: [],
}