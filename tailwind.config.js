/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './public/app.js'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        canvas: '#FAFAFA',
        obsidian: '#0D0D0D',
        stone: '#E8E6E1',
        muted: '#6E6D6A',
        accent: '#EAB308',
        accentHover: '#CA8A04',
      },
    },
  },
  plugins: [],
};
