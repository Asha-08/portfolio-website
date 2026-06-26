/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#A855F7",
        secondary: "#D946EF",
        "background-light": "#F3F4F6",
        "background-dark": "#0F0720",
        "card-dark": "#1A1033",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "1rem",
        xl: "1.5rem",
        "2xl": "2rem",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.15) 0%, rgba(15, 7, 32, 0) 70%)",
        "btn-gradient": "linear-gradient(90deg, #A855F7 0%, #D946EF 100%)",
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
      },
    },
  },
  plugins: [],
};
