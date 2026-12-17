import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#19c9e8',
          light: '#8beaff',
          dark: '#087f9c',
          dim: 'rgba(25,201,232,0.6)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #087f9c 0%, #8beaff 50%, #19c9e8 100%)',
        'dark-gradient': 'linear-gradient(180deg, #050505 0%, #0a0a0a 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
