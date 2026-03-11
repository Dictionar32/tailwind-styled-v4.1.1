/**
 * Next.js config — tailwind-styled-v4 integration
 *
 * withTailwindStyled() wraps the Next.js webpack config to:
 *   - Add the webpack transform loader
 *   - Generate tailwind.safelist.json on production build
 *   - Inject data-tw attributes in dev mode for DevTools
 */
import type { NextConfig } from "next"
import { withTailwindStyled } from "tailwind-styled-v4/compiler"

const nextConfig: NextConfig = {
  // Enable React 19 features
  experimental: {
    reactCompiler: true,
  },

  // styled-components SSR support
  compiler: {
    styledComponents: true,
  },
}

export default withTailwindStyled({
  /**
   * "zero-runtime" → kompilasi tw.tag ke static className saat build
   * "runtime"      → resolve di browser (lebih mudah debug, lebih lambat)
   *
   * Default: "runtime" di dev, "zero-runtime" di production
   */
  mode: process.env.NODE_ENV === "production" ? "zero-runtime" : "runtime",

  /**
   * Tambah data-tw="tw-xxxxx" attribute di dev mode.
   * Berguna untuk inspect di browser DevTools.
   */
  addDataAttr: process.env.NODE_ENV !== "production",

  /**
   * Generate tailwind.safelist.json saat production build.
   * File ini dipakai oleh tailwind.config.ts untuk menjaga
   * semua class yang dipakai tidak di-purge oleh Tailwind JIT.
   */
  generateSafelist: true,
  safelistOutput:   "tailwind.safelist.json",

  /**
   * Direktori yang discan untuk class extraction.
   */
  scanDirs: ["src", "app", "components", "lib"],
})(nextConfig)
