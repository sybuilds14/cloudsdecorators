/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#b9dbff',
          300: '#7bb8fa',
          400: '#3d92f2',
          500: '#1b6fd8',
          600: '#1457ad',
          700: '#104385',
          800: '#0d3364',
          900: '#0a2649',
        },
        ink: '#12233d',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(13, 51, 100, 0.25)',
      },
    },
  },
  plugins: [],
};
