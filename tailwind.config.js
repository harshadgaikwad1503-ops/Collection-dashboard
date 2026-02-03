/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'sl-teal': '#0097b2', // Main Header Teal
        'sl-dark-navy': '#0f2027', // Top Info Bar Dark
        'sl-light-bg': '#f3f4f6', // Light gray background for page
      },
    },
  },
  plugins: [],
}