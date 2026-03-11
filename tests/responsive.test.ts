/**
 * tailwind-styled-v4 — Responsive Engine Tests
 */

function isObject(v: any): boolean {
  return v !== null && typeof v === "object" && !Array.isArray(v)
}
const SCREENS = ["sm","md","lg","xl","2xl"] as const
function resolveResponsive(key: string, value: any): string {
  if (!isObject(value)) return `${key}-${value}`
  const classes: string[] = []
  const v = value as Record<string, any>
  if (v.base !== undefined) classes.push(`${key}-${v.base}`)
  for (const s of SCREENS) if (v[s] !== undefined) classes.push(`${s}:${key}-${v[s]}`)
  return classes.join(" ")
}

let passed = 0; let failed = 0
function assert(cond: boolean, msg: string) {
  if (cond) passed++
  else { failed++; console.error(`  ✗ FAIL: ${msg}`) }
}

// Scalar
assert(resolveResponsive("p", 4)      === "p-4",   "scalar number")
assert(resolveResponsive("p", "full") === "p-full", "scalar string")

// All breakpoints
const r1 = resolveResponsive("p", { sm: 2, md: 4, lg: 8, xl: 12 })
assert(r1.includes("sm:p-2"),  "sm:p-2")
assert(r1.includes("md:p-4"),  "md:p-4")
assert(r1.includes("lg:p-8"),  "lg:p-8")
assert(r1.includes("xl:p-12"), "xl:p-12")
assert(!r1.includes("2xl:"),   "no 2xl when not specified")

// Base + breakpoints
const r2 = resolveResponsive("p", { base: 2, lg: 6 })
assert(r2.includes("p-2"),    "base → no prefix")
assert(r2.includes("lg:p-6"), "lg breakpoint")
assert(!r2.includes("sm:"),   "no sm when not specified")

// Only specified screens
const r3 = resolveResponsive("w", { md: "full" })
assert(r3 === "md:w-full", "only md")

// Nested values
const r4 = resolveResponsive("grid-cols", { base: 1, sm: 2, lg: 3 })
assert(r4.includes("grid-cols-1"),    "base grid-cols-1")
assert(r4.includes("sm:grid-cols-2"), "sm:grid-cols-2")
assert(r4.includes("lg:grid-cols-3"), "lg:grid-cols-3")

// 2xl
const r5 = resolveResponsive("p", { "2xl": 16 })
assert(r5 === "2xl:p-16", "2xl breakpoint")

console.log(`\nResponsive engine tests: ${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)
