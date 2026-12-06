import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#080808',
          charcoal: '#121212',
          elevated: '#181818',
          gold: '#D4AF37',
          goldLight: '#F5D76E',
          white: '#FFFFFF',
          grey: '#B8B8B8',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 30px rgba(212, 175, 55, 0.22)',
        'gold-strong': '0 0 45px rgba(245, 215, 110, 0.35)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F5D76E 50%, #C59B27 100%)',
        'gold-radial': 'radial-gradient(circle at center, rgba(212, 175, 55, 0.16) 0%, rgba(8, 8, 8, 0) 70%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s ease infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
