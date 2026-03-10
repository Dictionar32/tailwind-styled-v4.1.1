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
  },
  plugins: [],
}

export default config
