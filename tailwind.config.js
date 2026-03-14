/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'mesa-cream': '#FDF0E6',
        'mesa-navy': '#1B2F6E',
        'mesa-coral': '#E8593C',
        'mesa-gold': '#F2A623',
        'mesa-teal': '#1D9E75',
        'mesa-white': '#FFFFFF',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        dm: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px',
      },
      boxShadow: {
        'mesa': '0 4px 24px rgba(27, 47, 110, 0.08)',
        'mesa-lg': '0 8px 32px rgba(27, 47, 110, 0.12)',
        'mesa-card': '0 2px 16px rgba(232, 89, 60, 0.08)',
      },
    },
  },
  plugins: [],
}
