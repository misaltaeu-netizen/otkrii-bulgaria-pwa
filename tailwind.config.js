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
          DEFAULT: '#00e5ff',
          dark: '#00b4cc',
        },
        neon: {
          green: '#39ff14',
          blue: '#00e5ff',
        },
      },
    },
  },
  plugins: [],
};
