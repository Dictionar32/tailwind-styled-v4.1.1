/**
 * tailwind-styled-v4 — Zero-Runtime Transform Tests
 */

// ── Helpers (inlined to avoid styled-components dep) ──────────────────────
function djb2(str: string): number {
  let h = 5381
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) ^ str.charCodeAt(i)
    h = h >>> 0
  }
  return h
}
function hashClass(input: string): string {
  return "tw-" + djb2(input).toString(16).slice(0, 5).padStart(5, "0")
}

function cleanTemplate(raw: string): string {
  return raw.split("\n").map(l => l.trim()).filter(Boolean).join(" ").replace(/\s+/g, " ").trim()
}
function isDynamic(raw: string): boolean { return raw.includes("${") }

function extractBaseFromObj(objectStr: string): string | null {
  const m = objectStr.match(/base\s*:\s*["'`]([^"'`]+)["'`]/)
  return m ? m[1].trim() : null
}
function extractVariantsFromObj(objectStr: string): Record<string, Record<string, string>> {
  const variants: Record<string, Record<string, string>> = {}
  const bm = objectStr.match(/variants\s*:\s*\{([\s\S]*?)\}\s*[,}]/)
  if (!bm) return variants
  const vrx = /(\w+)\s*:\s*\{([^}]+)\}/g
  let km: RegExpExecArray | null
  while ((km = vrx.exec(bm[1])) !== null) {
    variants[km[1]] = {}
    const vrx2 = /(\w+)\s*:\s*["'`]([^"'`]+)["'`]/g
    let vm: RegExpExecArray | null
    while ((vm = vrx2.exec(km[2])) !== null) variants[km[1]][vm[1]] = vm[2].trim()
  }
  return variants
}

let passed = 0; let failed = 0
function assert(cond: boolean, msg: string) {
  if (cond) passed++
  else { failed++; console.error(`  ✗ FAIL: ${msg}`) }
}

// ── 1. Template literal class extraction ────────────────────────────────────
const source1 = 'const Box = tw.div`p-4 bg-zinc-900\n  rounded-xl`'
const TEMPLATE_RE = /tw\.(\w+)`((?:[^`\\]|\\.)*)`/g
const ext: string[] = []
let m: RegExpExecArray | null
while ((m = TEMPLATE_RE.exec(source1)) !== null) {
  if (!isDynamic(m[2])) ext.push(...cleanTemplate(m[2]).split(" "))
}
assert(ext.includes("p-4"),         "extracted p-4")
assert(ext.includes("bg-zinc-900"), "extracted bg-zinc-900")
assert(ext.includes("rounded-xl"),  "extracted rounded-xl")

// ── 2. Dynamic templates are skipped ────────────────────────────────────────
const dynamic = 'tw.div`p-4 ${isActive && "bg-blue"}`'
let dynCount = 0
const dynRe = /tw\.(\w+)`((?:[^`\\]|\\.)*)`/g
let dm: RegExpExecArray | null
while ((dm = dynRe.exec(dynamic)) !== null) if (!isDynamic(dm[2])) dynCount++
assert(dynCount === 0, "dynamic template not transformed")

// ── 3. Object config base extraction ────────────────────────────────────────
const objSrc = `tw.button({ base: "px-4 py-2 rounded-lg font-medium", variants: { variant: { primary: "bg-blue-500", ghost: "border" } } })`
const base = extractBaseFromObj(objSrc)
assert(base === "px-4 py-2 rounded-lg font-medium", `base extraction (got "${base}")`)

// ── 4. Object config variants extraction ────────────────────────────────────
const vars = extractVariantsFromObj(objSrc)
assert(vars.variant?.primary === "bg-blue-500", "variant primary extracted")
assert(vars.variant?.ghost === "border",         "variant ghost extracted")

// ── 5. Hash stability ────────────────────────────────────────────────────────
const h1 = hashClass("div:p-4 bg-zinc-900")
const h2 = hashClass("div:p-4 bg-zinc-900")
const h3 = hashClass("button:px-4 py-2")
assert(h1 === h2,              "hash stable across calls")
assert(h1 !== h3,              "different input → different hash")
assert(h1.startsWith("tw-"),   "hash prefixed with tw-")
assert(h1.length === 8,        "hash is 8 chars (tw- + 5)")

// ── 6. Hash uniqueness ───────────────────────────────────────────────────────
const hashes = new Set(["div","span","button","p","section","main","article","aside"]
  .map(tag => hashClass(`${tag}:p-4 bg-zinc-900`)))
assert(hashes.size === 8, "different tags produce different hashes")

// ── 7. cleanTemplate normalizes whitespace ───────────────────────────────────
const messy = `
  p-4
  bg-zinc-900
  rounded-xl
`
assert(cleanTemplate(messy) === "p-4 bg-zinc-900 rounded-xl", "cleanTemplate normalizes")

console.log(`\nZero-runtime tests: ${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)
