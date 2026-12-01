/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#39ff14',
          dark: '#14a30a',
        },
        neon: {
          green: '#39ff14',
          mint: '#b6ff4a',
          deep: '#00cc44',
        },
      },
    },
  },
  plugins: [],
};
