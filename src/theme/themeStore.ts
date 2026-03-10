/**
 * tailwind-styled-v4 — Theme Store
 *
 * Global theme store that bridges tw token aliases to actual Tailwind classes.
 * Supports deep merging, change subscriptions, and SSR-safe usage.
 *
 * @example
 * setTheme({
 *   colors: { brand: "blue-600", muted: "zinc-500" },
 *   radius: { button: "lg", card: "2xl" },
 *   spacing: { section: "16", page: "24" }
 * })
 *
 * // In propEngine, bg="brand" → resolves to bg-blue-600
 */

export interface TailwindTheme {
  colors?:   Record<string, string>
  spacing?:  Record<string, string>
  radius?:   Record<string, string>
  shadow?:   Record<string, string>
  font?:     Record<string, string>
  fontSize?: Record<string, string>
  opacity?:  Record<string, string>
  duration?: Record<string, string>
  /** Arbitrary custom token namespace */
  [key: string]: Record<string, string> | undefined
}

export type ThemeListener = (theme: TailwindTheme) => void

// ─────────────────────────────────────────────────────────────────────────────
// Internal state
// ─────────────────────────────────────────────────────────────────────────────

let currentTheme: TailwindTheme    = {}
const listeners: Set<ThemeListener> = new Set()

// ─────────────────────────────────────────────────────────────────────────────
// Core API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Merge new theme tokens into the global theme.
 * Notifies all subscribers after update.
 */
export function setTheme(newTheme: TailwindTheme): void {
  // Deep merge per namespace
  for (const namespace in newTheme) {
    const incoming = newTheme[namespace]
    if (!incoming) continue

    currentTheme[namespace] = {
      ...(currentTheme[namespace] ?? {}),
      ...incoming,
    }
  }

  listeners.forEach(fn => fn(currentTheme))
}

/**
 * Replace the entire theme (non-merging).
 */
export function replaceTheme(theme: TailwindTheme): void {
  currentTheme = { ...theme }
  listeners.forEach(fn => fn(currentTheme))
}

/**
 * Get current theme state (shallow copy to prevent mutation).
 */
export function getTheme(): TailwindTheme {
  return { ...currentTheme }
}

/**
 * Get a specific namespace from the theme.
 */
export function getThemeNamespace(
  namespace: keyof TailwindTheme
): Record<string, string> {
  return { ...(currentTheme[namespace] ?? {}) }
}

/**
 * Reset theme to empty state. Useful in tests.
 */
export function resetTheme(): void {
  currentTheme = {}
  listeners.forEach(fn => fn(currentTheme))
}

// ─────────────────────────────────────────────────────────────────────────────
// Subscription API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Subscribe to theme changes.
 * Returns an unsubscribe function.
 *
 * @example
 * const unsub = onThemeChange(theme => {
 *   console.log("Theme changed:", theme)
 * })
 * unsub() // cleanup
 */
export function onThemeChange(listener: ThemeListener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

// ─────────────────────────────────────────────────────────────────────────────
// Token access helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Resolve a token alias to its theme value.
 * Returns the original value unchanged if no token matches.
 *
 * @example
 * // theme.colors = { brand: "blue-600" }
 * resolveThemeToken("colors", "brand") → "blue-600"
 * resolveThemeToken("colors", "zinc-500") → "zinc-500" (passthrough)
 */
export function resolveThemeToken(
  namespace: string,
  value: string
): string {
  const ns = currentTheme[namespace]
  if (!ns) return value
  return ns[value] ?? value
}

/**
 * Check if a value is a registered theme token.
 */
export function isThemeToken(namespace: string, value: string): boolean {
  return !!(currentTheme[namespace]?.[value])
}
