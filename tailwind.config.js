/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        space: ["var(--font-space-grotesk)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"]
      },
      colors: {
        priya: {
          cyan: "#00e5ff",
          blue: "#3b82f6",
          matte: "#06080f"
        }
      },
      boxShadow: {
        glow: "0 0 50px rgba(0,229,255,0.25)"
      }
    }
  },
  plugins: []
};
