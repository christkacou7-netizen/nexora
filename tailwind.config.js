/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        night: {
          50: '#f0f4fa',
          100: '#dbe5f3',
          200: '#bccfe8',
          300: '#90aed6',
          400: '#5c86bf',
          500: '#3a67a8',
          600: '#2c508c',
          700: '#254172',
          800: '#1e345c',
          900: '#14213d',
          950: '#0a1428',
        },
        glow: {
          300: '#7cc4fa',
          400: '#4da3f7',
          500: '#2b8af0',
          600: '#1a6fd4',
        },
      },
      boxShadow: {
        glow: '0 0 24px rgba(43, 138, 240, 0.35)',
        card: '0 4px 24px rgba(10, 20, 40, 0.08)',
        cardHover: '0 12px 40px rgba(10, 20, 40, 0.16)',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.6s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
