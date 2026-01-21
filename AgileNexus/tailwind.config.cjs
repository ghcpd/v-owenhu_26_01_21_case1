/******** Tailwind config ********/
/**
 * Tailwind configuration for AgileNexus.
 */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4f7ff",
          100: "#e6edff",
          200: "#c4d4ff",
          300: "#9ab3ff",
          400: "#6f8fff",
          500: "#4c6bff",
          600: "#344fe0",
          700: "#273bb3",
          800: "#1e2f8c",
          900: "#1b2a73"
        }
      },
      boxShadow: {
        floating: "0 10px 30px rgba(27,42,115,0.12)"
      }
    }
  },
  plugins: []
};
