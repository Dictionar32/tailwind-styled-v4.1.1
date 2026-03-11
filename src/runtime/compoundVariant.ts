/**
 * tailwind-styled-v4 — Compound Variant Engine
 *
 * Applies extra classes when multiple variant conditions are met simultaneously.
 *
 * @example
 * compoundVariants: [
 *   { variant: "primary", size: "lg", class: "shadow-lg shadow-blue-500/40" },
 *   { variant: "ghost",   size: "sm", class: "opacity-70" }
 * ]
 */

import type { CompoundVariant } from "../types/variants"

export function resolveCompound(
  compounds: CompoundVariant[],
  props: Record<string, any>
): string {
  if (!compounds || compounds.length === 0) return ""

  const classes: string[] = []

  for (const compound of compounds) {
    let match = true

    for (const key in compound) {
      // "class" and "className" are output keys, not condition keys
      if (key === "class" || key === "className") continue

      if (props[key] !== compound[key]) {
        match = false
        break
      }
    }

    if (match) {
      const cls = compound.class ?? compound.className
      if (cls) classes.push(cls)
    }
  }

  return classes.join(" ").trim()
}
