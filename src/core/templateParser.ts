/**
 * tailwind-styled-v4 — Template Parser
 *
 * Processes tagged template literals for the tw proxy.
 * Handles strings, arrays, conditionals, and nested tw values.
 *
 * @example
 * templateParser(["p-4 ", " bg-zinc-900"], ["rounded-xl"])
 * → "p-4 rounded-xl bg-zinc-900"
 *
 * // Conditional interpolation
 * const isActive = true
 * tw.div`p-4 ${isActive && "bg-blue-500"} rounded-xl`
 * → "p-4 bg-blue-500 rounded-xl"
 *
 * // Array interpolation
 * tw.div`p-4 ${["bg-zinc-900", "rounded-xl"]}`
 * → "p-4 bg-zinc-900 rounded-xl"
 */

/**
 * Resolve a single interpolated value to a string.
 * Handles: string, number, boolean, array, null/undefined.
 */
function resolveValue(value: unknown): string {
  if (value === null || value === undefined || value === false) return ""
  if (typeof value === "string")  return value
  if (typeof value === "number")  return String(value)
  if (Array.isArray(value))       return value.map(resolveValue).filter(Boolean).join(" ")
  if (typeof value === "object")  {
    // Handle object form: { "bg-blue-500": true, "bg-red-500": false }
    const obj = value as Record<string, unknown>
    return Object.keys(obj).filter(k => obj[k]).join(" ")
  }
  return ""
}

/**
 * Parse a tagged template literal into a normalized Tailwind class string.
 */
export function templateParser(
  strings: TemplateStringsArray | readonly string[],
  values: unknown[]
): string {
  let result = ""

  for (let i = 0; i < strings.length; i++) {
    result += strings[i]

    if (i < values.length) {
      const resolved = resolveValue(values[i])
      if (resolved) result += " " + resolved
    }
  }

  return result
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean)
    .join(" ")
    .replace(/\s{2,}/g, " ")
    .trim()
}

/**
 * Simple tagged template literal for static class strings.
 * Can be used standalone without tw proxy.
 *
 * @example
 * const classes = cls`p-4 bg-zinc-900 rounded-xl`
 * // → "p-4 bg-zinc-900 rounded-xl"
 */
export function cls(
  strings: TemplateStringsArray,
  ...values: unknown[]
): string {
  return templateParser(strings, values)
}
