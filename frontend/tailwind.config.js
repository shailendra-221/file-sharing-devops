/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dark: { 900:"#0d1117", 800:"#161b22", 700:"#21262d", 600:"#30363d", 500:"#3d444d" },
        brand:{ 400:"#58a6ff", 500:"#2563eb", 600:"#1d4ed8" }
      },
      animation: {
        "fade-in": "fadeIn 0.25s ease-in-out"
      },
      keyframes: {
        fadeIn: { "0%":{opacity:0,transform:"translateY(-6px)"}, "100%":{opacity:1,transform:"translateY(0)"} }
      }
    }
  },
  plugins: []
};
