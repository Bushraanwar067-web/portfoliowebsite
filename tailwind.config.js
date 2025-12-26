/** @type {import('tailwindcss').Config} */
import typography from '@tailwindcss/typography'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Playfair Display"', 'ui-serif', 'Georgia', 'serif'],
        body: ['Merriweather', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          500: '#8b5cf6',
          600: '#7c3aed',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
      },
      boxShadow: {
        glass: '0 10px 30px rgba(0,0,0,0.15)',
        neon: '0 0 30px rgba(139,92,246,0.45)',
      },
      backdropBlur: {
        glass: '14px',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        floaty: 'floaty 5s ease-in-out infinite',
      },
    },
  },
  plugins: [typography],
}
