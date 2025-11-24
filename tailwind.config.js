/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        secondary: "#f97316", // Orange color for secondary text
        dark: {
          100: "#2d2d2d",
          200: "#1a1a1a",
          300: "#0f0f0f",
        },
      },
    },
  },
  plugins: [],
};
