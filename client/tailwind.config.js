/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#4dabf7',
          DEFAULT: '#228be6',
          dark: '#1c7ed6',
        },
        secondary: {
          light: '#f1f3f5',
          DEFAULT: '#e9ecef',
          dark: '#dee2e6',
        },
      },
    },
  },
  plugins: [],
};