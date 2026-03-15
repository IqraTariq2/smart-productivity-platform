/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f3f5ff',
          100: '#e5e9ff',
          200: '#c7d1ff',
          300: '#a1b2ff',
          400: '#7b90ff',
          500: '#4f5dff',
          600: '#3a46db',
          700: '#2833aa',
          800: '#1c247c',
          900: '#141a57',
        },
        accent: {
          100: '#fff4e5',
          500: '#ff9f43',
        },
        muted: '#f5f7fb',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.08)',
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

