/**
 * tailwind-styled-v4 — Responsive Engine
 *
 * Converts a value or responsive object into Tailwind prefix classes.
 *
 * @example
 * resolveResponsive("p", 4)              → "p-4"
 * resolveResponsive("p", { sm:2, lg:8 }) → "sm:p-2 lg:p-8"
 * resolveResponsive("p", { base:1, md:4 })→ "p-1 md:p-4"
 */

import { isObject } from "../utils/isObject"

const SCREENS = ["sm", "md", "lg", "xl", "2xl"] as const
type Screen = (typeof SCREENS)[number]

type ResponsiveValue<T = string | number> =
  | T
  | ({ base?: T } & Partial<Record<Screen, T>>)

export function resolveResponsive(
  key: string,
  value: ResponsiveValue
): string {
  if (!isObject(value)) {
    return `${key}-${value}`
  }

  const classes: string[] = []
  const v = value as Record<string, any>

  // base (no screen prefix)
  if (v.base !== undefined) {
    classes.push(`${key}-${v.base}`)
  }

  for (const screen of SCREENS) {
    if (v[screen] !== undefined) {
      classes.push(`${screen}:${key}-${v[screen]}`)
    }
  }

  return classes.join(" ")
}
