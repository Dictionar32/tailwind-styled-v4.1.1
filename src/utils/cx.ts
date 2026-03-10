/**
 * tailwind-styled-v4 — cx() utility
 *
 * Ultra-lightweight class joiner (~100 bytes minified).
 * Drop-in replacement for clsx in runtime-critical paths.
 *
 * Supports:
 *   - Strings
 *   - Arrays (nested)
 *   - Objects { "class": boolean }
 *   - Falsy values (ignored)
 *
 * @example
 * cx("p-4", "bg-zinc-900")                          → "p-4 bg-zinc-900"
 * cx("p-4", isActive && "bg-blue-500")              → "p-4 bg-blue-500"
 * cx(["p-4", "m-2"], { hidden: false, flex: true }) → "p-4 m-2 flex"
 * cx("p-4", undefined, null, false, 0)              → "p-4"
 */

type CxInput =
  | string
  | number
  | boolean
  | null
  | undefined
  | CxInput[]
  | Record<string, boolean | undefined | null>

export function cx(...inputs: CxInput[]): string {
  const parts: string[] = []
  flatten(inputs, parts)
  return parts.join(" ")
}

function flatten(inputs: CxInput[], out: string[]): void {
  for (const input of inputs) {
    if (!input) continue

    if (typeof input === "string") {
      out.push(input)
      continue
    }

    if (typeof input === "number") {
      out.push(String(input))
      continue
    }

    if (Array.isArray(input)) {
      flatten(input, out)
      continue
    }

    if (typeof input === "object") {
      for (const key in input) {
        if (input[key]) out.push(key)
      }
    }
  }
}

/**
 * cx with tailwind-merge deduplication.
 * Use this when you need conflict resolution (e.g. p-4 overriding p-2).
 * Slightly heavier than cx() — import separately.
 */
export function cxm(...inputs: CxInput[]): string {
  // Lazy import tailwind-merge to keep cx() itself zero-dep
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { twMerge } = require("tailwind-merge") as typeof import("tailwind-merge")
    return twMerge(cx(...inputs))
  } catch {
    return cx(...inputs)
  }
}
