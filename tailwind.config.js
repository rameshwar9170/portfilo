/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        heading: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: {
          50: '#f0efff',
          100: '#e2e0ff',
          200: '#c8c4ff',
          300: '#a59eff',
          400: '#847bff',
          500: '#6C63FF',
          600: '#5a50f5',
          700: '#493ee0',
          800: '#3c33b8',
          900: '#332d91',
          950: '#1f1b5c',
        },
      },
    },
  },
  plugins: [],
};
