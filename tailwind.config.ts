import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          300: '#e7cb87',
          400: '#d7b45f',
          500: '#bd9340'
        }
      },
      fontFamily: {
        sans: ['var(--font-montserrat)', 'sans-serif'],
        display: ['var(--font-cormorant)', 'serif']
      },
      boxShadow: {
        glow: '0 0 60px rgba(215, 180, 95, 0.18)'
      }
    }
  },
  plugins: []
};

export default config;
