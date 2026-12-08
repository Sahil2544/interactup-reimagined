import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "sans-serif"],
        display: ["Inter", "sans-serif"],
      },
      colors: {
        navy: "#1E3A8A",
        teal: "#0D9488",
        bgLight: "#F8FAFC",
        card: "#FFFFFF",
        accent: "#1E3A8A",
      },
    },
  },
  plugins: [],
}
export default config