/**
 * tailwind-styled-v4 — Class Extractor
 *
 * Scans source code and extracts all Tailwind classes used via:
 *   - Template literal syntax:  tw.div`p-4 bg-zinc-900`
 *   - Object config syntax:     tw.div({ base: "p-4 bg-zinc-900" })
 *   - cv() calls:               cv({ base: "...", variants: { ... } })
 *   - className strings:        className="p-4 bg-zinc-900"
 *   - clsx/cn calls:            cn("p-4", "bg-zinc-900")
 *
 * Used to generate Tailwind safelist and enable JIT tree-shaking.
 */

const PATTERNS = [
  // tw.tag`classes` or tw.tag({ base: "classes" })
  /tw\.\w+`([^`]+)`/g,
  /tw\.\w+\(\s*\{[^}]*base\s*:\s*["']([^"']+)["']/g,

  // cv({ base: "..." })
  /cv\(\s*\{[^}]*base\s*:\s*["']([^"']+)["']/g,

  // variant values: primary: "bg-blue-500 text-white"
  /:\s*["']([a-z][\w\s:-]+)["']/g,

  // className="..." or className={...}
  /className\s*=\s*["']([^"']+)["']/g,

  // clsx / cn / twMerge calls with string literals
  /(?:clsx|cn|twMerge|mergeClasses)\(([^)]+)\)/g,
]

export function extractClasses(code: string): string[] {
  const classes = new Set<string>()

  for (const pattern of PATTERNS) {
    const regex = new RegExp(pattern.source, pattern.flags)
    let match: RegExpExecArray | null

    while ((match = regex.exec(code)) !== null) {
      const raw = match[1] ?? ""
      // Split on whitespace and filter valid Tailwind-like tokens
      raw
        .split(/[\s,'"]+/)
        .map(c => c.trim())
        .filter(c => c.length > 0 && /^[-a-z0-9:/[\]!.]+$/.test(c))
        .forEach(c => classes.add(c))
    }
  }

  return Array.from(classes).sort()
}
