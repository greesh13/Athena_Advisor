/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF6B00',
          50:  '#FFF3E8',
          100: '#FFE4C4',
          200: '#FFC78A',
          300: '#FFAA52',
          400: '#FF8C1A',
          500: '#FF6B00',
          600: '#CC5600',
          700: '#994000',
          800: '#662B00',
          900: '#331500',
        },
      },
    },
  },
  plugins: [],
};

