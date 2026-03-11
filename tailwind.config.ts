<<<<<<< HEAD
import type { Config } from "tailwindcss"

let safelist: string[] = []
try {
  const data = require("./tailwind.safelist.json")
  safelist = data.safelist ?? []
} catch { /* belum ada */ }

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  safelist,
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
=======
/**
 * Tailwind CSS v4 config — root (untuk library development)
 *
 * Dipakai saat develop library itu sendiri.
 * Untuk project Next.js / Vite, lihat examples/*/tailwind.config.ts
 */
import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
    "./examples/**/*.{ts,tsx}",
    "./tests/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {},
>>>>>>> 9f3d730b0e532fd8aa5ea30968756155524ae3c6
  },
  plugins: [],
}

export default config
