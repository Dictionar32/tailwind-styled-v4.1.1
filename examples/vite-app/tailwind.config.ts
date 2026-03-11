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
  },
  plugins: [],
}

export default config
