/**
 * tailwind-styled-v4 — Default Theme
 *
 * Ready-to-use semantic token system.
 * Call loadDefaultTheme() once in your app entry point (_app.tsx / layout.tsx).
 *
 * @example
 * // app/layout.tsx
 * import { loadDefaultTheme } from "tailwind-styled-v4"
 * loadDefaultTheme()
 *
 * // Now you can use semantic tokens:
 * <Box bg="primary" text="foreground" rounded="card" />
 * // → bg-blue-600 text-white rounded-2xl
 */

import { setTheme } from "./themeStore"

export function loadDefaultTheme(): void {
  setTheme({
    // ── Colors ─────────────────────────────────────────────────────────────
    colors: {
      // Brand
      primary:     "blue-600",
      "primary-hover": "blue-700",
      "primary-light": "blue-100",

      secondary:   "violet-600",
      "secondary-hover": "violet-700",

      // Semantic
      success:     "emerald-500",
      warning:     "amber-500",
      danger:      "red-500",
      info:        "sky-500",

      // Neutral
      foreground:  "white",
      background:  "zinc-950",
      surface:     "zinc-900",
      "surface-2": "zinc-800",
      "surface-3": "zinc-700",

      muted:       "zinc-500",
      subtle:      "zinc-400",
      border:      "zinc-700",
      "border-light": "zinc-200",

      // Text
      "text-primary":   "zinc-50",
      "text-secondary": "zinc-400",
      "text-muted":     "zinc-600",

      // Interactive
      link:        "blue-400",
      "link-hover": "blue-300",
    },

    // ── Spacing ────────────────────────────────────────────────────────────
    spacing: {
      xs:      "2",
      sm:      "4",
      md:      "6",
      lg:      "8",
      xl:      "12",
      "2xl":   "16",
      "3xl":   "24",
      section: "16",
      page:    "24",
    },

    // ── Border Radius ──────────────────────────────────────────────────────
    radius: {
      none:    "none",
      xs:      "sm",
      sm:      "md",
      md:      "lg",
      lg:      "xl",
      xl:      "2xl",
      card:    "2xl",
      button:  "lg",
      badge:   "full",
      pill:    "full",
      input:   "md",
    },

    // ── Shadows ────────────────────────────────────────────────────────────
    shadow: {
      xs:     "sm",
      sm:     "md",
      md:     "lg",
      lg:     "xl",
      xl:     "2xl",
      card:   "xl",
      modal:  "2xl",
      none:   "none",
    },

    // ── Typography ─────────────────────────────────────────────────────────
    font: {
      sans:  "sans",
      mono:  "mono",
      serif: "serif",
    },

    fontSize: {
      caption: "xs",
      small:   "sm",
      body:    "base",
      lead:    "lg",
      title:   "xl",
      heading: "2xl",
      display: "4xl",
    },

    // ── Transitions ────────────────────────────────────────────────────────
    duration: {
      fast:   "150",
      normal: "200",
      slow:   "300",
      slower: "500",
    },

    // ── Opacity ────────────────────────────────────────────────────────────
    opacity: {
      disabled: "50",
      muted:    "70",
      subtle:   "40",
    },
  })
}

/**
 * Load a minimal dark theme for fintech/crypto/Web3 UIs.
 * Matches aanragil.design token conventions.
 */
export function loadDarkTheme(): void {
  setTheme({
    colors: {
      primary:     "blue-500",
      secondary:   "indigo-500",
      accent:      "cyan-400",
      background:  "zinc-950",
      surface:     "zinc-900",
      "surface-2": "zinc-800",
      foreground:  "zinc-50",
      muted:       "zinc-500",
      border:      "zinc-800",
      success:     "emerald-400",
      warning:     "amber-400",
      danger:      "red-400",
    },
    radius: {
      card:   "xl",
      button: "lg",
      badge:  "full",
      input:  "md",
    },
  })
}
