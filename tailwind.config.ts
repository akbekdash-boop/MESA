import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'night-deep': '#08091F',
        'night-mid': '#0F1235',
        'night-surface': '#161A45',
        'night-border': '#252B5C',
        gold: '#F4C842',
        'gold-soft': '#F9E49A',
        'gold-dim': '#8B6F1E',
        sand: '#E8D5A3',
        rose: '#E8A090',
        success: '#6FCF97',
        'text-primary': '#F5F0E8',
        'text-secondary': '#9BA8CC',
        'text-muted': '#5C6690',
      },
      fontFamily: {
        amiri: ['Amiri', 'serif'],
        lora: ['Lora', 'serif'],
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        'twinkle-slow': 'twinkle 5s ease-in-out infinite',
        'twinkle-fast': 'twinkle 2s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
