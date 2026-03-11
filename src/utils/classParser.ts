/**
 * tailwind-styled-v4 — Class Parser Utilities
 */

/**
 * Parse a Tailwind class string into a deduplicated sorted array.
 *
 * @example
 * parseClassString("p-4  bg-zinc-900  p-4") → ["bg-zinc-900", "p-4"]
 */
export function parseClassString(cls: string): string[] {
  return Array.from(
    new Set(
      cls
        .split(/\s+/)
        .map(c => c.trim())
        .filter(Boolean)
    )
  )
}

/**
 * Normalize a class string: trim, deduplicate, sort, collapse whitespace.
 *
 * @example
 * normalizeClasses("  p-4   bg-zinc-900  p-4  ") → "bg-zinc-900 p-4"
 */
export function normalizeClasses(cls: string): string {
  return parseClassString(cls).sort().join(" ")
}

/**
 * Split a class string into groups: base classes vs modifier classes.
 *
 * @example
 * splitModifiers("p-4 hover:bg-blue-500 md:p-8")
 * → { base: ["p-4"], modifiers: ["hover:bg-blue-500", "md:p-8"] }
 */
export function splitModifiers(cls: string): {
  base: string[]
  modifiers: string[]
} {
  const classes  = parseClassString(cls)
  const base: string[]      = []
  const modifiers: string[] = []

  for (const c of classes) {
    if (c.includes(":")) modifiers.push(c)
    else base.push(c)
  }

  return { base, modifiers }
}

/**
 * Check if a string looks like a valid Tailwind class token.
 *
 * @example
 * isValidClass("bg-blue-500") → true
 * isValidClass("not a class")  → false
 */
export function isValidClass(cls: string): boolean {
  return /^!?[-a-z0-9]+(?:[:/[\]().#,]+[-a-z0-9_]+)*$/.test(cls)
}

/**
 * Extract modifier prefix from a class.
 *
 * @example
 * getModifier("hover:bg-blue-500") → "hover"
 * getModifier("md:p-4")           → "md"
 * getModifier("p-4")              → null
 */
export function getModifier(cls: string): string | null {
  const idx = cls.indexOf(":")
  return idx > -1 ? cls.slice(0, idx) : null
}

/**
 * Strip modifier prefix from a class.
 *
 * @example
 * stripModifier("hover:bg-blue-500") → "bg-blue-500"
 * stripModifier("p-4")              → "p-4"
 */
export function stripModifier(cls: string): string {
  const idx = cls.indexOf(":")
  return idx > -1 ? cls.slice(idx + 1) : cls
}

/**
 * Group classes by their modifier prefix.
 *
 * @example
 * groupByModifier("p-4 hover:bg-blue-500 hover:text-white md:p-8")
 * → { "": ["p-4"], hover: ["bg-blue-500", "text-white"], md: ["p-8"] }
 */
export function groupByModifier(cls: string): Record<string, string[]> {
  const classes = parseClassString(cls)
  const groups: Record<string, string[]> = {}

  for (const c of classes) {
    const mod = getModifier(c) ?? ""
    const base = stripModifier(c)
    if (!groups[mod]) groups[mod] = []
    groups[mod].push(base)
  }

  return groups
}
