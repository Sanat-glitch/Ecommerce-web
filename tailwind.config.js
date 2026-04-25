/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-jost)', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fafaf9',
          100: '#f5f4f0',
          200: '#e8e4db',
          300: '#d4cdbf',
          400: '#b8ad9c',
          500: '#9c8e7a',
          600: '#7d6e59',
          700: '#5c5043',
          800: '#3d3530',
          900: '#1e1a17',
          950: '#0f0d0b',
        },
        gold: {
          300: '#f0d080',
          400: '#e8c060',
          500: '#c8a040',
          600: '#a07820',
        },
      },
      letterSpacing: {
        widest: '0.3em',
        ultra: '0.5em',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
