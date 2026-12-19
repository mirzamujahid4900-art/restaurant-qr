import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#ecfdf3', 100: '#d1fae0', 500: '#16a34a', 600: '#15803d', 700: '#166534' },
        charcoal: { 700: '#2a2f33', 800: '#1d2124', 900: '#14171a' },
      },
    },
  },
  plugins: [],
};
export default config;
