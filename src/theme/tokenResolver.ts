/**
 * tailwind-styled-v4 — Token Resolver
 *
 * Resolves design token aliases → Tailwind class segments.
 * Used by propEngine to support semantic color names, spacing aliases, etc.
 *
 * @example
 * // theme: { colors: { brand: "blue-600", danger: "red-500" } }
 * resolveToken("colors", "brand")   → "blue-600"
 * resolveToken("colors", "danger")  → "red-500"
 * resolveToken("colors", "zinc-900") → "zinc-900"  (passthrough)
 *
 * resolveToken("radius", "card")    → "2xl"  (if themed)
 * resolveToken("radius", "md")      → "md"   (passthrough)
 */

import { resolveThemeToken } from "./themeStore"

export type TokenNamespace =
  | "colors"
  | "spacing"
  | "radius"
  | "shadow"
  | "font"
  | "fontSize"
  | "opacity"
  | "duration"
  | (string & {})

/**
 * Resolve a value through the token system.
 * Multi-level: first checks theme tokens, then returns raw value.
 */
export function resolveToken(namespace: TokenNamespace, value: string): string {
  return resolveThemeToken(namespace, value)
}

/**
 * Resolve a color token → Tailwind color class segment.
 * Supports:
 *   "brand"       → theme.colors.brand → "blue-600"
 *   "blue-600"    → passthrough
 *   "white"/"black" → passthrough
 *
 * @example
 * resolveColor("brand")   → "blue-600"
 * resolveColor("zinc-500") → "zinc-500"
 */
export function resolveColor(value: string): string {
  return resolveToken("colors", value)
}

/**
 * Resolve a spacing token.
 *
 * @example
 * resolveSpacing("section") → "16" (if theme.spacing.section = "16")
 * resolveSpacing("4")       → "4" (passthrough)
 */
export function resolveSpacing(value: string | number): string {
  if (typeof value === "number") return String(value)
  return resolveToken("spacing", value)
}

/**
 * Resolve a border-radius token.
 *
 * @example
 * resolveRadius("card") → "2xl"  (if themed)
 * resolveRadius("lg")   → "lg"   (passthrough)
 */
export function resolveRadius(value: string): string {
  return resolveToken("radius", value)
}

/**
 * Resolve multiple tokens at once.
 * Returns a Record of resolved values.
 *
 * @example
 * resolveTokens("colors", ["brand", "muted", "zinc-900"])
 * → { brand: "blue-600", muted: "zinc-500", "zinc-900": "zinc-900" }
 */
export function resolveTokens(
  namespace: TokenNamespace,
  values: string[]
): Record<string, string> {
  const result: Record<string, string> = {}
  for (const v of values) {
    result[v] = resolveToken(namespace, v)
  }
  return result
}
