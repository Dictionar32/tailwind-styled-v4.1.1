/**
 * tailwind-styled-v4 — AST Transform Core
 *
 * Pure-string AST-like transformer yang menganalisis source code dan
 * mengubah semua tw.tag`...` / tw.tag({...}) calls menjadi static
 * className strings (zero-runtime output).
 *
 * Dipakai oleh:
 *   - swcPlugin.ts    → SWC/Next.js transform
 *   - vitePlugin.ts   → Vite/Rollup transform
 *   - nextPlugin.ts   → Next.js webpack loader
 *   - postcssPlugin.ts → PostCSS safelist generation
 *
 * Zero-runtime berarti output akhirnya adalah:
 *   BEFORE: const Box = tw.div`p-4 bg-zinc-900`
 *   AFTER:  const Box = styled.div``.attrs(()=>({className:"p-4 bg-zinc-900"}))``)
 *
 * Untuk kasus yang pure static (tidak ada dynamic expr),
 * output bisa di-inline langsung sebagai string literal:
 *   AFTER: const Box = styled.div.attrs(()=>({className:"p-4 bg-zinc-900"}))``)
 */

import { normalizeClasses } from "../utils/classParser"
import { hashClass }        from "../utils/hash"

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface TransformOptions {
  /**
   * "runtime"     → keep tw.tag, resolve at runtime (default dev mode)
   * "zero-runtime"→ transform to styled.tag with static className
   * "extract-only"→ do not transform, only extract class names
   */
  mode?: "runtime" | "zero-runtime" | "extract-only"

  /** Add data-tw attribute for debugging in dev tools */
  addDataAttr?: boolean

  /** Generate unique stable hash per component for CSS layer naming */
  generateHash?: boolean

  /** Tailwind prefix (if configured in tailwind.config.ts) */
  prefix?: string

  /** Filename being transformed — used for source maps */
  filename?: string
}

export interface TransformResult {
  code: string
  classes: string[]
  map?: string
  changed: boolean
}

export interface ExtractedComponent {
  tag: string
  classes: string[]
  variants: Record<string, Record<string, string>>
  isStatic: boolean
  line: number
  col: number
  hash: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Regex patterns
// ─────────────────────────────────────────────────────────────────────────────

/** tw.div`classes` */
const TEMPLATE_LITERAL_RE = /\btw\.(\w+)`((?:[^`\\]|\\.)*)`/g

/** tw.div({ base: "...", variants: {...} }) */
const OBJECT_CONFIG_RE    = /\btw\.(\w+)\(\s*(\{[\s\S]*?\})\s*\)/g

/** tw(Component)`classes` */
const WRAP_COMPONENT_RE   = /\btw\((\w+)\)`((?:[^`\\]|\\.)*)`/g

/** Card.extend`extra-classes` */
const EXTEND_CALL_RE      = /(\w+)\.extend`((?:[^`\\]|\\.)*)`/g

/** import { tw } from "tailwind-styled-v4" */
const IMPORT_RE           = /import\s*\{[^}]*\btw\b[^}]*\}\s*from\s*["']tailwind-styled-v4["']/

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function cleanTemplateLiteral(raw: string): string {
  return raw
    .split("\n")
    .map(l => l.trim())
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim()
}

function isDynamic(raw: string): boolean {
  return raw.includes("${")
}

function extractBaseFromObjectConfig(objectStr: string): string | null {
  const baseMatch = objectStr.match(/base\s*:\s*["'`]([^"'`]+)["'`]/)
  return baseMatch ? baseMatch[1].trim() : null
}

function extractVariantsFromObjectConfig(
  objectStr: string
): Record<string, Record<string, string>> {
  const variants: Record<string, Record<string, string>> = {}

  const variantsBlockMatch = objectStr.match(/variants\s*:\s*\{([\s\S]*?)\}\s*[,}]/)
  if (!variantsBlockMatch) return variants

  const block = variantsBlockMatch[1]

  // Match each variant key: { value: "classes", ... }
  const variantKeyRe = /(\w+)\s*:\s*\{([^}]+)\}/g
  let km: RegExpExecArray | null

  while ((km = variantKeyRe.exec(block)) !== null) {
    const variantName = km[1]
    const innerBlock  = km[2]
    variants[variantName] = {}

    const valueRe = /(\w+)\s*:\s*["'`]([^"'`]+)["'`]/g
    let vm: RegExpExecArray | null
    while ((vm = valueRe.exec(innerBlock)) !== null) {
      variants[variantName][vm[1]] = vm[2].trim()
    }
  }

  return variants
}

function buildStaticAttrs(
  classes: string,
  opts: TransformOptions,
  tag: string,
  hash?: string
): string {
  const dataAttr = opts.addDataAttr && hash
    ? `, "data-tw": "${hash}"`
    : ""
  return `styled.${tag}.attrs(() => ({ className: "${classes}"${dataAttr} }))\`\``
}

function buildStyledTagWithVariants(
  tag: string,
  base: string,
  _variants: Record<string, Record<string, string>>,
  opts: TransformOptions
): string {
  // For variant configs, we keep a slim runtime resolver but pre-extract base
  const dataAttr = opts.addDataAttr ? `, "data-tw": "${tag}"` : ""
  const normalizedBase = normalizeClasses(base)
  return `styled.${tag}.attrs((p) => ({
    className: [
      "${normalizedBase}",
      p.className
    ].filter(Boolean).join(" ")${dataAttr}
  }))\`\``
}

// ─────────────────────────────────────────────────────────────────────────────
// Main transform
// ─────────────────────────────────────────────────────────────────────────────

export function transformSource(
  source: string,
  opts: TransformOptions = {}
): TransformResult {
  const { mode = "zero-runtime", addDataAttr = false, generateHash = true } = opts

  // Short-circuit: if file doesn't use tw, skip
  if (!IMPORT_RE.test(source) && !source.includes("tw.")) {
    return { code: source, classes: [], changed: false }
  }

  let code    = source
  let changed = false
  const allClasses: string[] = []

  if (mode === "extract-only") {
    const classes = extractAllClasses(source)
    return { code: source, classes, changed: false }
  }

  if (mode === "runtime") {
    // In runtime mode, still extract for safelist but don't transform
    return { code: source, classes: extractAllClasses(source), changed: false }
  }

  // ── zero-runtime mode ───────────────────────────────────────────────────

  // 1. Transform tw.tag`classes` → styled.tag.attrs(...)``
  code = code.replace(
    TEMPLATE_LITERAL_RE,
    (_match, tag: string, content: string) => {
      if (isDynamic(content)) {
        // Cannot statically resolve dynamic expressions — fall through to runtime
        return _match
      }

      const classes = cleanTemplateLiteral(content)
      const hash    = generateHash ? hashClass(`${tag}:${classes}`) : undefined

      allClasses.push(...classes.split(/\s+/).filter(Boolean))
      changed = true

      return buildStaticAttrs(classes, { addDataAttr }, tag, hash)
    }
  )

  // 2. Transform tw.tag({ base, variants }) → styled.tag.attrs(...)``
  code = code.replace(
    OBJECT_CONFIG_RE,
    (_match, tag: string, objectStr: string) => {
      const base     = extractBaseFromObjectConfig(objectStr)
      const variants = extractVariantsFromObjectConfig(objectStr)

      if (!base) return _match

      const baseClasses = normalizeClasses(base)
      allClasses.push(...baseClasses.split(/\s+/).filter(Boolean))

      // Collect all variant classes too
      for (const vMap of Object.values(variants)) {
        for (const cls of Object.values(vMap)) {
          allClasses.push(...cls.split(/\s+/).filter(Boolean))
        }
      }

      changed = true

      if (Object.keys(variants).length === 0) {
        const hash = generateHash ? hashClass(`${tag}:${baseClasses}`) : undefined
        return buildStaticAttrs(baseClasses, { addDataAttr }, tag, hash)
      }

      return buildStyledTagWithVariants(tag, baseClasses, variants, { addDataAttr })
    }
  )

  // 3. Transform Component.extend`classes` → Component with merged attrs
  code = code.replace(
    EXTEND_CALL_RE,
    (_match, componentName: string, content: string) => {
      if (isDynamic(content)) return _match

      const classes = cleanTemplateLiteral(content)
      allClasses.push(...classes.split(/\s+/).filter(Boolean))
      changed = true

      return `styled(${componentName}).attrs((p) => ({
  className: [p.className, "${classes}"].filter(Boolean).join(" ")
}))\`\``
    }
  )

  // 4. Add styled import if not present
  if (changed && !source.includes("import styled from")) {
    code = `import styled from "styled-components"\n${code}`
  }

  return {
    code,
    classes: Array.from(new Set(allClasses)),
    changed,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Class extractor (used separately for safelist generation)
// ─────────────────────────────────────────────────────────────────────────────

export function extractAllClasses(source: string): string[] {
  const classes = new Set<string>()

  const addClasses = (str: string) => {
    str
      .split(/\s+/)
      .map(c => c.trim())
      .filter(c => c.length > 0 && /^[-a-z0-9:/[\]!.]+$/.test(c))
      .forEach(c => classes.add(c))
  }

  // Template literals
  let m: RegExpExecArray | null
  const re1 = new RegExp(TEMPLATE_LITERAL_RE.source, "g")
  while ((m = re1.exec(source)) !== null) addClasses(m[2])

  // Object base
  const re2 = new RegExp(OBJECT_CONFIG_RE.source, "g")
  while ((m = re2.exec(source)) !== null) {
    const base = extractBaseFromObjectConfig(m[2])
    if (base) addClasses(base)

    const variants = extractVariantsFromObjectConfig(m[2])
    for (const vMap of Object.values(variants)) {
      for (const cls of Object.values(vMap)) addClasses(cls)
    }
  }

  // extend
  const re3 = new RegExp(EXTEND_CALL_RE.source, "g")
  while ((m = re3.exec(source)) !== null) addClasses(m[2])

  // className="..."
  const classNameRe = /className\s*=\s*["']([^"']+)["']/g
  while ((m = classNameRe.exec(source)) !== null) addClasses(m[1])

  // cn / clsx / twMerge
  const cnRe = /(?:cn|clsx|twMerge|mergeClasses)\s*\(([^)]+)\)/g
  while ((m = cnRe.exec(source)) !== null) {
    const inner = m[1].replace(/["'`]/g, " ")
    addClasses(inner)
  }

  return Array.from(classes).sort()
}

// ─────────────────────────────────────────────────────────────────────────────
// Batch transform (for build plugins)
// ─────────────────────────────────────────────────────────────────────────────

export function transformBatch(
  files: Array<{ path: string; source: string }>,
  opts: TransformOptions = {}
): {
  results: Array<TransformResult & { path: string }>
  allClasses: string[]
} {
  const allClasses = new Set<string>()

  const results = files.map(({ path, source }) => {
    const result = transformSource(source, { ...opts, filename: path })
    result.classes.forEach(c => allClasses.add(c))
    return { ...result, path }
  })

  return {
    results,
    allClasses: Array.from(allClasses).sort(),
  }
}
