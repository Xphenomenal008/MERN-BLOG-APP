/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}', // Adjust path to your React files
  ],
  theme: {
    extend: {
      colors: {
        'vagabond-beige': '#F5E8C7',
        'vagabond-black': '#1A1A1A',
        'vagabond-red': '#8B0000',
        'vagabond-pink': '#FF697F',
        'vagabond-beige': '#F5E8C7',
        'vagabond-black': '#1A1A1A',
        'vagabond-red': '#8B0000',
        'vagabond-light': '#F5F1E9',
        'vagabond-cream': '#EDE0D4',
        'vagabond-charcoal': '#1C2526',
        'vagabond-red': '#D94A2F',
      },
      fontFamily: {
        'roboto': ['Roboto', 'sans-serif'],
        'zen-kurenaido': ['"Zen Kurenaido"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};