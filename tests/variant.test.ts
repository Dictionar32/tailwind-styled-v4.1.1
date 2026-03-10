/**
 * tailwind-styled-v4 — Variant Engine Tests
 * Run: ts-node -P tsconfig.test.json tests/variant.test.ts
 */

// Inline resolveVariants (no styled-components dep needed for test)
function resolveVariants(
  variants: Record<string, Record<string, string>>,
  props: Record<string, any>,
  defaultVariants?: Record<string, string>
): string {
  if (!variants) return ""
  const classes: string[] = []
  for (const key in variants) {
    const value = props[key] ?? defaultVariants?.[key]
    if (value == null) continue
    const style = variants[key][String(value)]
    if (style) classes.push(style)
  }
  return classes.join(" ").trim()
}

function resolveCompound(
  compounds: Array<Record<string, any>>,
  props: Record<string, any>
): string {
  if (!compounds?.length) return ""
  const classes: string[] = []
  for (const c of compounds) {
    let match = true
    for (const key in c) {
      if (key === "class" || key === "className") continue
      if (props[key] !== c[key]) { match = false; break }
    }
    if (match) {
      const cls = c.class ?? c.className
      if (cls) classes.push(cls)
    }
  }
  return classes.join(" ").trim()
}

const variants = {
  variant: { primary: "bg-blue-500 text-white", ghost: "bg-transparent border" },
  size:    { sm: "h-8 px-3 text-sm", lg: "h-12 px-6 text-base" },
}

const compounds = [
  { variant: "primary", size: "lg",  class: "shadow-lg shadow-blue-500/30" },
  { variant: "ghost",   size: "sm",  class: "opacity-70" },
]

let passed = 0; let failed = 0
function assert(cond: boolean, msg: string) {
  if (cond) { passed++; }
  else { failed++; console.error(`  ✗ FAIL: ${msg}`) }
}

// resolveVariants
assert(resolveVariants(variants, { variant: "primary", size: "sm" }).includes("bg-blue-500"),   "primary variant")
assert(resolveVariants(variants, { variant: "primary", size: "sm" }).includes("h-8"),            "sm size")
assert(resolveVariants(variants, {}, { variant: "ghost", size: "lg" }).includes("bg-transparent"), "default ghost")
assert(resolveVariants(variants, {}, { variant: "ghost", size: "lg" }).includes("h-12"),           "default lg size")
assert(resolveVariants(variants, { variant: "primary" }, { variant: "ghost" }).includes("bg-blue-500"), "prop overrides default")
assert(!resolveVariants(variants, { variant: "primary" }, { variant: "ghost" }).includes("bg-transparent"), "default not applied when prop set")
assert(resolveVariants(variants, { variant: "nonexistent" }) === "", "unknown variant → empty")

// resolveCompound
assert(resolveCompound(compounds, { variant: "primary", size: "lg" }).includes("shadow-lg"),   "compound primary+lg")
assert(resolveCompound(compounds, { variant: "ghost",   size: "sm" }).includes("opacity-70"), "compound ghost+sm")
assert(!resolveCompound(compounds, { variant: "primary", size: "sm" }).includes("shadow-lg"), "no false compound match")
assert(resolveCompound(compounds, { variant: "ghost", size: "lg" }) === "", "partial compound = no match")
assert(resolveCompound([], { variant: "primary" }) === "", "empty compounds")

console.log(`\nVariant tests: ${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)
