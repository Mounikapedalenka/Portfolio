/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        lightBlue: "#60A5FA",
        dark: "#0F172A",
        secondary: "#64748B",
      },
    },
  },
  plugins: [],
}