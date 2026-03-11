/**
 * tailwind-styled-v4 — Prop Engine Tests
 */

// Inline resolveResponsive to avoid styled-components dep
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

type PropResolver = (value: any) => string
const propMap: Record<string, PropResolver> = {
  p:    v => resolveResponsive("p", v),
  px:   v => resolveResponsive("px", v),
  py:   v => resolveResponsive("py", v),
  m:    v => resolveResponsive("m", v),
  mx:   v => resolveResponsive("mx", v),
  bg:   v => resolveResponsive("bg", v),
  text: v => resolveResponsive("text", v),
  w:    v => resolveResponsive("w", v),
  h:    v => resolveResponsive("h", v),
  flex: v => v === true ? "flex" : v === false ? "" : resolveResponsive("flex", v),
  shadow: v => v === true ? "shadow" : resolveResponsive("shadow", v),
  grow:   v => v === true ? "grow" : v === false ? "grow-0" : `grow-${v}`,
  hidden: v => v === true ? "hidden" : "",
}
function resolveProps(props: Record<string, any>): string {
  const classes: string[] = []
  for (const key in props) {
    const resolver = propMap[key]
    if (!resolver) continue
    const value = props[key]
    if (value === undefined || value === null || value === false) continue
    const cls = resolver(value)
    if (cls) classes.push(cls)
  }
  return classes.join(" ").trim()
}

let passed = 0; let failed = 0
function assert(cond: boolean, msg: string) {
  if (cond) passed++
  else { failed++; console.error(`  ✗ FAIL: ${msg}`) }
}

// Scalar values
assert(resolveProps({ p: 4 }) === "p-4",                             "p:4 → p-4")
assert(resolveProps({ px: 2, py: 6 }).includes("px-2"),              "px:2")
assert(resolveProps({ px: 2, py: 6 }).includes("py-6"),              "py:6")
assert(resolveProps({ mx: "auto" }) === "mx-auto",                   "mx:auto")
assert(resolveProps({ bg: "zinc-900" }).includes("bg-zinc-900"),      "bg:zinc-900")
assert(resolveProps({ text: "white" }).includes("text-white"),        "text:white")

// Boolean props
assert(resolveProps({ flex: true }) === "flex",                       "flex:true → flex")
assert(resolveProps({ shadow: true }) === "shadow",                   "shadow:true → shadow")
assert(resolveProps({ grow: false }) === "grow-0",                    "grow:false → grow-0")

// Falsy skipped
assert(resolveProps({ hidden: false }) === "",                        "hidden:false → empty")
assert(resolveProps({ p: undefined }) === "",                         "undefined → empty")
assert(resolveProps({ p: null }) === "",                              "null → empty")

// Unknown props ignored
assert(!resolveProps({ foobar: "baz" }).includes("foobar"),           "unknown prop ignored")

// Responsive object
const r = resolveProps({ p: { sm: 2, md: 4, lg: 8 } })
assert(r.includes("sm:p-2") && r.includes("md:p-4") && r.includes("lg:p-8"), "responsive p")

console.log(`\nProp engine tests: ${passed} passed, ${failed} failed`)
if (failed > 0) process.exit(1)
