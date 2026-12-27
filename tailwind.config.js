/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        marigold: '#E0A93B',
        sky: '#7FB8D6',
        danger: '#B23A30',
        shield: '#18665F',
        teal: '#18665F',
        ink: 'rgb(var(--ink-rgb) / <alpha-value>)',
        paper: 'var(--paper)',
        card: 'var(--card)',
        card2: 'var(--card-2)',
        honey: '#8A5300',
      },
      fontFamily: { ui: ['Nunito', 'system-ui', 'sans-serif'], pixel: ['Silkscreen', 'Pixelify Sans', 'monospace'] },
      borderRadius: { card: '20px' },
    },
  },
  plugins: [],
}
