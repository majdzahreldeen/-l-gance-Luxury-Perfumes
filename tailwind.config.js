/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        gold: {
          50: '#fefdf8',
          100: '#fef7e0',
          200: '#fdecc4',
          300: '#fbdb9b',
          400: '#f7c66f',
          500: '#d4af37',
          600: '#b8860b',
          700: '#9b6f0a',
          800: '#7d5a0e',
          900: '#694910',
        },
        cream: {
          50: '#fefefe',
          100: '#fefcf8',
          200: '#fdf8f0',
          300: '#fbf2e8',
          400: '#f8ebe0',
          500: '#f5e6d8',
          600: '#e8d3c4',
          700: '#d4bfa8',
          800: '#bfa88c',
          900: '#8a7866',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(212, 175, 55, 0.6)' },
        }
      }
    },
  },
  plugins: [],
};