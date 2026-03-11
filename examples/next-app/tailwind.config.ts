/**
 * Tailwind CSS v4 config — Next.js example
 *
 * Menggunakan safelist.json yang dihasilkan oleh tailwind-styled-v4
 * agar semua class dinamis tidak di-purge oleh JIT.
 */
import type { Config } from "tailwindcss"

// Auto-generated oleh: npm run build:safelist
// Jalankan setelah setiap perubahan signifikan pada komponen
let safelist: string[] = []
try {
  const safelistData = require("./tailwind.safelist.json")
  safelist = safelistData.safelist ?? []
} catch {
  // File belum ada — aman, Tailwind tetap jalan
}

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  safelist,
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      animation: {
        "fade-in":   "fadeIn 0.3s ease-in-out",
        "slide-up":  "slideUp 0.3s ease-out",
        "slide-down":"slideDown 0.3s ease-out",
        "scale-in":  "scaleIn 0.2s ease-out",
      },
      keyframes: {
        fadeIn:    { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp:   { from: { transform: "translateY(8px)", opacity: "0" }, to: { transform: "translateY(0)", opacity: "1" } },
        slideDown: { from: { transform: "translateY(-8px)", opacity: "0" }, to: { transform: "translateY(0)", opacity: "1" } },
        scaleIn:   { from: { transform: "scale(0.95)", opacity: "0" }, to: { transform: "scale(1)", opacity: "1" } },
      },
    },
  },
  plugins: [],
}

export default config
