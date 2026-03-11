import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { tailwindStyledPlugin } from "tailwind-styled-v4/compiler"

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),

    // tailwind-styled-v4 zero-runtime transform
    tailwindStyledPlugin({
      /**
       * "zero-runtime" → transform tw.tag ke static className di build
       * "runtime"      → dev mode, resolve di browser
       */
      mode: "zero-runtime",

      /** Inject data-tw attribute untuk DevTools inspection */
      addDataAttr: true,

      /** Auto-generate tailwind.safelist.json */
      generateSafelist: true,

      /** Direktori yang discan */
      scanDirs: ["src"],
    }),
  ],
})
