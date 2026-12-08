/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        rosebrand: {
          50: '#FFF5F8',
          100: '#FFE8F0',
          200: '#FFD1E1',
          300: '#FFA9C7',
          400: '#F472A0',
          500: '#E1467C',
          600: '#C42962',
          700: '#9F1D4C',
          800: '#831B41',
          900: '#6E1A39',
        },
        blush: {
          cream: '#FFF9FB',
          soft: '#FDF2F6',
          mist: '#FCE7EF',
          border: '#F7D8E4',
        },
        ink: {
          900: '#1D181C',
          700: '#42383F',
          500: '#6E616A',
          400: '#948690',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 35px -10px rgba(225, 70, 124, 0.12), 0 4px 14px -4px rgba(29, 24, 28, 0.04)',
        card: '0 16px 40px -16px rgba(196, 41, 98, 0.14), 0 2px 10px rgba(29, 24, 28, 0.03)',
        glow: '0 8px 30px rgba(225, 70, 124, 0.28)',
      },
      animation: {
        'fade-up': 'fadeUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
