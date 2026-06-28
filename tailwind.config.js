/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        marker: ['"Caveat"', '"Segoe Print"', '"Comic Sans MS"', 'cursive'],
      },
      boxShadow: {
        board: '0 24px 70px rgb(15 23 42 / 0.14), inset 0 0 0 1px rgb(15 23 42 / 0.07)',
        chalkboard: '0 24px 70px rgb(0 0 0 / 0.4), inset 0 0 0 1px rgb(255 255 255 / 0.08)',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
