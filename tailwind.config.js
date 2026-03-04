/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#AE0031',
        secondary: '#F3393A',
        light:{
          100:'#D6C6FF',
          200:'#B199FF',
          300:'#8C6BFF',
        },
        dark:{
          100:'#4B3A75',
          200:'#2E1E50',
        },
        accent:"#AB8BFF",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },

    },
  },
  plugins: [],
}