/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:    '#0F172A',
          navymd:  '#1E293B',
          red:     '#DC2626',
          reddk:   '#B91C1C',
          redlt:   '#FEF2F2',
          gold:    '#D97706',
          goldlt:  '#FEF3C7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Oswald', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.10)',
        cta:  '0 8px 32px rgba(220,38,38,0.30)',
      },
    },
  },
  plugins: [],
}
