/**
 * tailwind-styled-v4 — Variant Engine
 *
 * Resolves variant props → Tailwind classes.
 * Supports defaultVariants and boolean variants.
 *
 * @example
 * const variants = {
 *   variant: { primary: "bg-blue-500", ghost: "bg-transparent" },
 *   size:    { sm: "h-8 px-3", lg: "h-12 px-6" }
 * }
 * resolveVariants(variants, { variant:"primary", size:"lg" }, { size:"sm" })
 * → "bg-blue-500 h-12 px-6"
 */

import type { VariantMap } from "../types/variants"

export function resolveVariants(
  variants: VariantMap,
  props: Record<string, any>,
  defaultVariants?: Record<string, string>
): string {
  if (!variants) return ""

  const classes: string[] = []

  for (const key in variants) {
    // Prop value takes priority over defaultVariant
    const value = props[key] ?? defaultVariants?.[key]
    if (value === undefined || value === null) continue

    const variantMap = variants[key]
    const style = variantMap[String(value)]

    if (style) classes.push(style)
  }

  return classes.join(" ").trim()
}
