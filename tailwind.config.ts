import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '390px',
      },
      colors: {
        olive: {
          50: '#F4F8ED',
          100: '#E6F0D6',
          200: '#CEE1B2',
          300: '#AFCC84',
          400: '#8EB358',
          500: '#6E9637',
          600: '#5B7F2B',
          700: '#476321',
          800: '#394F1E',
          900: '#31431C',
          950: '#18240B',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      borderRadius: {
        card: '16px',
        sheet: '20px',
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(15, 23, 42, 0.06), 0 1px 3px 0 rgba(15, 23, 42, 0.04)',
        sheet: '0 -8px 32px rgba(15, 23, 42, 0.14)',
        nav: '0 -2px 12px rgba(15, 23, 42, 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
