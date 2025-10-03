/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        palestine: {
          red: '#CE1126',
          white: '#FFFFFF',
          black: '#000000',
          green: '#007A3D',
        },
      },
    },
  },
  plugins: [],
}

