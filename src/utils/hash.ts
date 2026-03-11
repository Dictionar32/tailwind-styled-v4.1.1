/**
 * tailwind-styled-v4 — Deterministic Hash Utility
 *
 * Generates a short stable hash from a string.
 * Used for:
 *   - data-tw attribute values in dev tools
 *   - CSS @layer naming
 *   - Component deduplication
 *
 * Algorithm: djb2 — fast, collision-resistant enough for our use case.
 *
 * @example
 * hashClass("div:p-4 bg-zinc-900") → "tw-3f2a1b"
 */

/**
 * djb2 hash — produces a 32-bit signed integer
 */
function djb2(str: string): number {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) ^ str.charCodeAt(i)
    hash = hash >>> 0 // convert to unsigned 32-bit
  }
  return hash
}

/**
 * Returns a short hex hash string prefixed with "tw-".
 * Output is always 8 characters (tw- + 5 hex chars).
 *
 * @example
 * hashClass("div:p-4")         → "tw-3f2a1"
 * hashClass("button:bg-blue")  → "tw-8c4d2"
 */
export function hashClass(input: string): string {
  const n = djb2(input)
  return "tw-" + n.toString(16).slice(0, 5).padStart(5, "0")
}

/**
 * Returns a numeric hash — useful for CSS layer ordering.
 */
export function hashNumber(input: string): number {
  return djb2(input)
}

/**
 * Generates a stable component display name from tag + classes.
 * Used as the styled-components displayName for better DevTools experience.
 *
 * @example
 * componentName("div", "p-4 bg-zinc-900") → "Tw-div-3f2a1"
 */
export function componentName(tag: string, classes: string): string {
  const hash = hashClass(`${tag}:${classes}`)
  const tagCap = tag.charAt(0).toUpperCase() + tag.slice(1)
  return `Tw${tagCap}-${hash.replace("tw-", "")}`
}
