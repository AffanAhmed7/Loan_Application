/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#1F4E79',
        },
        accent: {
          green: '#27AE60',
        },
        error: {
          red: '#E74C3C',
        },
        warning: {
          amber: '#F39C12',
        },
      },
    },
  },
  plugins: [],
};
