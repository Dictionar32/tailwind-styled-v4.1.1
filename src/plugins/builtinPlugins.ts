/**
 * tailwind-styled-v4 — Built-in Plugins
 *
 * Optional curated plugins. Call loadBuiltinPlugins() in your app entry point.
 *
 * @example
 * // _app.tsx or layout.tsx
 * import { loadBuiltinPlugins } from "tailwind-styled-v4"
 * loadBuiltinPlugins()
 */

import { registerPlugin } from "./registerPlugin"

export function loadBuiltinPlugins(): void {

  // ── Animation ───────────────────────────────────────────────────
  registerPlugin({
    name: "animation",
    props: {
      animate:  v => `animate-${v}`,
      duration: v => `duration-${v}`,
      delay:    v => `delay-${v}`,
      ease:     v => `ease-${v}`,
    }
  })

  // ── Grid Helpers ─────────────────────────────────────────────────
  registerPlugin({
    name: "grid",
    props: {
      grid:    v => v === true ? "grid" : `grid-cols-${v}`,
      gridCols: v => `grid-cols-${v}`,
      gridRows: v => `grid-rows-${v}`,
      autoRows: v => `auto-rows-${v}`,
      autoCols: v => `auto-cols-${v}`,
    }
  })

  // ── Backdrop ─────────────────────────────────────────────────────
  registerPlugin({
    name: "backdrop",
    props: {
      backdropBlur:     v => `backdrop-blur-${v}`,
      backdropBrightness: v => `backdrop-brightness-${v}`,
      backdropContrast: v => `backdrop-contrast-${v}`,
      backdropSaturate: v => `backdrop-saturate-${v}`,
    }
  })

  // ── Text Gradient ────────────────────────────────────────────────
  registerPlugin({
    name: "gradient",
    props: {
      gradientFrom: v => `from-${v}`,
      gradientVia:  v => `via-${v}`,
      gradientTo:   v => `to-${v}`,
      gradient:     v => `bg-gradient-to-${v}`,
    }
  })

  // ── Scroll Behavior ──────────────────────────────────────────────
  registerPlugin({
    name: "scroll",
    props: {
      scrollSmooth: v => v === true ? "scroll-smooth" : "",
      scrollAuto:   v => v === true ? "scroll-auto" : "",
      snapAlign:    v => `snap-${v}`,
      snapType:     v => `snap-${v}`,
    }
  })

  // ── Print ────────────────────────────────────────────────────────
  registerPlugin({
    name: "print",
    props: {
      printHidden: v => v === true ? "print:hidden" : "",
      printBlock:  v => v === true ? "print:block" : "",
    }
  })
}
