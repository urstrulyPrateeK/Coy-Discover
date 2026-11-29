/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coy: {
          pink: "#FF6B8A",
          rose: "#FF3366",
          violet: "#8B5CF6",
          dark: "#1A1A2E",
          card: "#16213E",
          surface: "#0F3460",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
