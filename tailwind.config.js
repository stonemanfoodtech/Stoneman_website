/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette taken from the Stoneman logo
        forest: { DEFAULT: '#0B5A43', 600: '#0E6B50', 700: '#0B5A43', 800: '#08402F', 900: '#062E22' },
        teal: { DEFAULT: '#00968A', 400: '#22B3A6', 500: '#00968A', 600: '#007E74' },
        leaf: { DEFAULT: '#4CAF7D', 300: '#8ED3AE', 400: '#66C092', 500: '#4CAF7D' },
        lime: { DEFAULT: '#A8C64A', 300: '#CFE38F', 400: '#B9D263', 500: '#A8C64A' },
        aqua: { DEFAULT: '#76F7E3', 100: '#E3FDF8', 200: '#BFF9EF', 300: '#76F7E3' },
        mint: { 50: '#F5FBF8', 100: '#EAF6F0', 200: '#D7EEE3' },
        ink: { DEFAULT: '#0F2A22', 600: '#3F5A51', 500: '#5F776F' },
        mango: '#F7A928',
        berry: '#EF5B6E',
      },
      fontFamily: {
        display: ['"Montserrat"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px -8px rgba(11,90,67,0.18), inset 0 1px 0 rgba(255,255,255,0.8)',
        lift: '0 24px 60px -20px rgba(11,90,67,0.35)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-16px)' } },
        drift: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(30px,-30px) scale(1.08)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shine: { '0%': { transform: 'translateX(-120%) skewX(-20deg)' }, '100%': { transform: 'translateX(220%) skewX(-20deg)' } },
        gradient: { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        ripple: { from: { transform: 'scale(0)', opacity: '0.5' }, to: { transform: 'scale(4)', opacity: '0' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        drift: 'drift 14s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        shine: 'shine 3.5s ease-in-out infinite',
        gradient: 'gradient 6s ease infinite',
        ripple: 'ripple 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
}
