/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{tsx,ts}",
    "./components/**/*.{tsx,ts}",
    "./services/**/*.{tsx,ts}",
    "./engine/**/*.{tsx,ts}",
    "./types/**/*.{tsx,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
