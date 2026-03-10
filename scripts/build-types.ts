#!/usr/bin/env ts-node
/**
 * tailwind-styled-v4 — Build Types Script
 *
 * Regenerates src/types/tailwind.generated.ts dengan semua Tailwind classes.
 * Run: npm run build:types
 *
 * Output: ~58.000+ class definitions untuk VSCode IntelliSense autocomplete.
 */

import fs   from "fs"
import path from "path"

// ─────────────────────────────────────────────────────────────────────────────
// Scales
// ─────────────────────────────────────────────────────────────────────────────

const SPACING = [
  "px","0","0.5","1","1.5","2","2.5","3","3.5","4","5","6","7","8",
  "9","10","11","12","14","16","20","24","28","32","36","40","44","48",
  "52","56","60","64","72","80","96"
]
const SCREENS     = ["sm","md","lg","xl","2xl"]
const COLORS_BASE = [
  "slate","gray","zinc","neutral","stone","red","orange","amber","yellow",
  "lime","green","emerald","teal","cyan","sky","blue","indigo","violet",
  "purple","fuchsia","pink","rose"
]
const SHADES      = ["50","100","200","300","400","500","600","700","800","900","950"]
const RADIUS      = ["none","sm","","md","lg","xl","2xl","3xl","full"]
const SHADOWS     = ["sm","","md","lg","xl","2xl","inner","none"]
const OPACITY_VAL = ["0","5","10","15","20","25","30","35","40","45","50","55","60","65","70","75","80","85","90","95","100"]
const FONT_SIZES  = ["xs","sm","base","lg","xl","2xl","3xl","4xl","5xl","6xl","7xl","8xl","9xl"]
const FONT_WEIGHTS= ["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"]
const BLUR_VAL    = ["none","sm","","md","lg","xl","2xl","3xl"]
const Z_INDEX     = ["0","10","20","30","40","50","auto"]
const DURATION    = ["0","75","100","150","200","300","500","700","1000"]
const EASE        = ["linear","in","out","in-out"]

// ─────────────────────────────────────────────────────────────────────────────
// Color generation
// ─────────────────────────────────────────────────────────────────────────────

const allColors: string[] = []
for (const c of COLORS_BASE) for (const s of SHADES) allColors.push(`${c}-${s}`)
allColors.push("white","black","transparent","current","inherit")

// ─────────────────────────────────────────────────────────────────────────────
// Class generators
// ─────────────────────────────────────────────────────────────────────────────

const all = new Set<string>()
const add = (cls: string) => cls && all.add(cls)
const addMany = (arr: string[]) => arr.forEach(add)

// Colors → bg, text, border, ring, from, via, to
allColors.forEach(c => {
  add(`bg-${c}`); add(`text-${c}`); add(`border-${c}`)
  add(`ring-${c}`); add(`from-${c}`); add(`via-${c}`); add(`to-${c}`)
  add(`fill-${c}`); add(`stroke-${c}`); add(`caret-${c}`); add(`accent-${c}`)
  add(`shadow-${c}`); add(`outline-${c}`); add(`divide-${c}`)
})

// Spacing
for (const prefix of ["p","px","py","pt","pb","pl","pr","m","mx","my","mt","mb","ml","mr","gap","gap-x","gap-y","space-x","space-y"]) {
  SPACING.forEach(s => add(`${prefix}-${s}`))
  add(`${prefix}-auto`)
}

// Sizing
for (const prefix of ["w","h","min-w","max-w","min-h","max-h","size"]) {
  SPACING.forEach(s => add(`${prefix}-${s}`))
  ;["auto","full","screen","min","max","fit","px","svw","svh","dvw","dvh"].forEach(e => add(`${prefix}-${e}`))
  ;["1/2","1/3","2/3","1/4","2/4","3/4","1/5","2/5","3/5","4/5"].forEach(f => add(`${prefix}-${f}`))
}

// Typography
FONT_SIZES.forEach(s => { add(`text-${s}`); add(`text-${s}/tight`); add(`text-${s}/relaxed`) })
FONT_WEIGHTS.forEach(w => add(`font-${w}`))
;["none","tight","snug","normal","relaxed","loose"].forEach(l => add(`leading-${l}`))
SPACING.forEach(s => add(`leading-${s}`))
;["tighter","tight","normal","wide","wider","widest"].forEach(t => add(`tracking-${t}`))

// Rounded
for (const side of ["","t-","b-","l-","r-","tl-","tr-","bl-","br-","s-","e-","ss-","se-","es-","ee-"]) {
  RADIUS.forEach(r => {
    if (r) add(`rounded-${side}${r}`)
    else   add(`rounded${side ? "-" + side.slice(0,-1) : ""}`)
  })
}

// Shadows / Blur / Opacity
SHADOWS.forEach(s => add(s ? `shadow-${s}` : "shadow"))
BLUR_VAL.forEach(b => add(b ? `blur-${b}` : "blur"))
OPACITY_VAL.forEach(o => add(`opacity-${o}`))

// Flexbox
addMany([
  "flex","inline-flex","flex-row","flex-col","flex-row-reverse","flex-col-reverse",
  "flex-wrap","flex-nowrap","flex-wrap-reverse",
  "flex-1","flex-auto","flex-initial","flex-none",
  "flex-grow","flex-shrink",
  "grow","grow-0","shrink","shrink-0",
  "items-start","items-center","items-end","items-baseline","items-stretch",
  "justify-start","justify-center","justify-end","justify-between","justify-around","justify-evenly","justify-stretch","justify-normal",
  "self-auto","self-start","self-center","self-end","self-stretch","self-baseline",
  "content-normal","content-center","content-start","content-end","content-between","content-around","content-evenly","content-stretch",
  "place-content-center","place-content-start","place-content-end","place-content-between","place-content-around","place-content-evenly","place-content-stretch",
  "place-items-start","place-items-center","place-items-end","place-items-stretch","place-items-baseline",
  "place-self-auto","place-self-start","place-self-center","place-self-end","place-self-stretch",
])
const fracs = ["1/2","1/3","2/3","1/4","2/4","3/4","1/5","2/5","3/5","4/5","1/6","5/6","1/12","full"]
fracs.forEach(f => add(`basis-${f}`))
SPACING.forEach(s => add(`basis-${s}`))

// Grid
const gridNums = ["1","2","3","4","5","6","7","8","9","10","11","12"]
gridNums.forEach(n => {
  add(`grid-cols-${n}`); add(`grid-rows-${n}`)
  add(`col-span-${n}`); add(`row-span-${n}`)
  add(`col-start-${n}`); add(`col-end-${n}`)
  add(`row-start-${n}`); add(`row-end-${n}`)
})
;["none","subgrid"].forEach(v => { add(`grid-cols-${v}`); add(`grid-rows-${v}`) })
;["auto","fr","min","max"].forEach(v => {
  add(`auto-cols-${v}`); add(`auto-rows-${v}`)
})
add("col-span-full"); add("row-span-full")
addMany(["grid","inline-grid"])

// Transitions + Animation
addMany(["transition","transition-all","transition-colors","transition-opacity","transition-shadow","transition-transform","transition-none"])
DURATION.forEach(d => { add(`duration-${d}`); add(`delay-${d}`) })
EASE.forEach(e => add(`ease-${e}`))
addMany(["animate-none","animate-spin","animate-ping","animate-pulse","animate-bounce"])

// Display / Position / Layout
addMany([
  "block","inline-block","inline","hidden","list-item","table","table-cell",
  "table-row","table-column","table-caption","flow-root","contents",
  "static","fixed","absolute","relative","sticky",
  "visible","invisible","collapse","sr-only","not-sr-only",
  "float-left","float-right","float-none","float-start","float-end",
  "clear-left","clear-right","clear-both","clear-none",
  "isolate","isolation-auto",
])
Z_INDEX.forEach(z => add(`z-${z}`))
;["top","right","bottom","left","inset","inset-x","inset-y","inset-s","inset-e","start","end"].forEach(p => {
  SPACING.forEach(s => add(`${p}-${s}`))
  ;["auto","full","px","1/2","1/3","2/3","1/4","3/4"].forEach(v => add(`${p}-${v}`))
})

// Overflow
;["auto","hidden","visible","scroll","clip"].forEach(t => {
  add(`overflow-${t}`); add(`overflow-x-${t}`); add(`overflow-y-${t}`)
})

// Border
;["","0","2","4","8"].forEach(w => {
  ;["","t","b","l","r","x","y","s","e"].forEach(side => {
    const key = side ? `border-${side}` : "border"
    add(w ? `${key}-${w}` : key)
  })
})
;["solid","dashed","dotted","double","none","hidden"].forEach(s => add(`border-${s}`))

// Cursor
;["auto","default","pointer","wait","text","move","not-allowed","crosshair",
  "grab","grabbing","zoom-in","zoom-out","none","col-resize","row-resize",
  "ew-resize","ns-resize","help","progress","context-menu"].forEach(c => add(`cursor-${c}`))

// Background misc
addMany([
  "bg-fixed","bg-local","bg-scroll",
  "bg-clip-border","bg-clip-padding","bg-clip-content","bg-clip-text",
  "bg-origin-border","bg-origin-padding","bg-origin-content",
  "bg-no-repeat","bg-repeat","bg-repeat-x","bg-repeat-y","bg-repeat-round","bg-repeat-space",
  "bg-center","bg-top","bg-right-top","bg-right","bg-right-bottom",
  "bg-bottom","bg-left-bottom","bg-left","bg-left-top",
  "bg-auto","bg-cover","bg-contain",
])
;["t","tr","r","br","b","bl","l","tl"].forEach(d => add(`bg-gradient-to-${d}`))

// Backdrop
BLUR_VAL.forEach(b => add(b ? `backdrop-blur-${b}` : "backdrop-blur"))
OPACITY_VAL.forEach(o => add(`backdrop-opacity-${o}`))

// Transforms
;["0","50","75","90","95","100","105","110","125","150"].forEach(v => {
  add(`scale-${v}`); add(`scale-x-${v}`); add(`scale-y-${v}`)
})
;["0","1","2","3","6","12","45","90","180"].forEach(v => {
  add(`rotate-${v}`); add(`-rotate-${v}`)
})
SPACING.forEach(s => {
  add(`translate-x-${s}`); add(`translate-y-${s}`)
  add(`-translate-x-${s}`); add(`-translate-y-${s}`)
})
;["0","1","2","3","6","12"].forEach(v => {
  add(`skew-x-${v}`); add(`skew-y-${v}`)
  add(`-skew-x-${v}`); add(`-skew-y-${v}`)
})
addMany(["transform","transform-gpu","transform-none"])

// Misc utility
addMany([
  "truncate","text-ellipsis","text-clip",
  "whitespace-nowrap","whitespace-normal","whitespace-pre","whitespace-pre-wrap",
  "whitespace-pre-line","whitespace-break-spaces",
  "break-normal","break-words","break-all","break-keep",
  "hyphens-none","hyphens-manual","hyphens-auto",
  "list-none","list-disc","list-decimal","list-inside","list-outside",
  "text-left","text-center","text-right","text-justify","text-start","text-end",
  "uppercase","lowercase","capitalize","normal-case",
  "italic","not-italic",
  "underline","overline","line-through","no-underline",
  "decoration-solid","decoration-double","decoration-dotted","decoration-dashed","decoration-wavy",
  "antialiased","subpixel-antialiased",
  "outline","outline-none","outline-dashed","outline-dotted","outline-double",
  "ring","ring-0","ring-1","ring-2","ring-4","ring-8","ring-inset",
  "ring-offset-0","ring-offset-1","ring-offset-2","ring-offset-4","ring-offset-8",
  "aspect-auto","aspect-square","aspect-video",
  "object-contain","object-cover","object-fill","object-none","object-scale-down",
  "object-top","object-center","object-bottom","object-left","object-right",
  "container","mx-auto",
  "grayscale","invert","sepia","saturate","brightness","contrast","hue-rotate","drop-shadow",
  "pointer-events-none","pointer-events-auto",
  "select-none","select-text","select-all","select-auto",
  "resize-none","resize","resize-x","resize-y",
  "scroll-auto","scroll-smooth",
  "scroll-m-0","scroll-p-0",
  "snap-none","snap-x","snap-y","snap-both","snap-mandatory","snap-proximity",
  "snap-align-none","snap-start","snap-center","snap-end","snap-always","snap-normal",
  "touch-auto","touch-none","touch-pan-x","touch-pan-y","touch-manipulation",
  "will-change-auto","will-change-scroll","will-change-contents","will-change-transform",
  "appearance-none","appearance-auto",
  "line-clamp-1","line-clamp-2","line-clamp-3","line-clamp-4","line-clamp-5","line-clamp-6","line-clamp-none",
  "columns-1","columns-2","columns-3","columns-4","columns-5","columns-6",
  "break-before-auto","break-before-avoid","break-before-all","break-before-page","break-before-column",
  "break-after-auto","break-after-avoid","break-after-all","break-after-page","break-after-column",
  "break-inside-auto","break-inside-avoid","break-inside-avoid-page","break-inside-avoid-column",
  "box-border","box-content",
  "table-auto","table-fixed",
  "border-collapse","border-separate",
  "caption-top","caption-bottom",
  "print:hidden","print:block",
])

// ─────────────────────────────────────────────────────────────────────────────
// Add responsive + state prefixes
// ─────────────────────────────────────────────────────────────────────────────

const base = Array.from(all)

const STATE_PREFIXES = [
  "hover:","focus:","active:","disabled:","visited:","checked:","required:",
  "invalid:","valid:","placeholder:","focus-within:","focus-visible:",
  "group-hover:","group-focus:","peer-hover:","peer-focus:","peer-checked:",
  "first:","last:","odd:","even:","first-of-type:","last-of-type:",
  "only:","only-of-type:","empty:",
  "dark:","dark:hover:","dark:focus:","dark:focus-visible:","dark:group-hover:",
]

const extras = new Set<string>()
for (const cls of base) {
  for (const screen of SCREENS) extras.add(`${screen}:${cls}`)
  for (const prefix of STATE_PREFIXES) extras.add(`${prefix}${cls}`)
}

const allClasses = [...base, ...Array.from(extras)].sort()
const unique     = Array.from(new Set(allClasses))

// ─────────────────────────────────────────────────────────────────────────────
// Write output
// ─────────────────────────────────────────────────────────────────────────────

const typeContent = `/**
 * Generated by tailwind-styled-v4 — build:types
 * Classes: ${unique.length.toLocaleString()}
 * Generated: ${new Date().toISOString()}
 *
 * DO NOT EDIT — run \`npm run build:types\` to regenerate.
 *
 * Covers:
 *   - 22 color palettes × 11 shades + white/black/transparent
 *   - All spacing, sizing, typography, flex, grid, layout utilities
 *   - Responsive prefixes: sm: md: lg: xl: 2xl:
 *   - State prefixes: hover: focus: active: disabled: dark: group-hover: peer-*
 *   - 20+ additional state variants
 */

export type TailwindClass =
${unique.map(c => `  | "${c}"`).join("\n")}
`

const outputFile = path.resolve(__dirname, "../src/types/tailwind.generated.ts")
fs.writeFileSync(outputFile, typeContent)

console.log(`\n[tailwind-styled-v4] build:types complete`)
console.log(`  Classes:  ${unique.length.toLocaleString()}`)
console.log(`  Base:     ${base.length.toLocaleString()}`)
console.log(`  +Prefixed: ${Array.from(extras).length.toLocaleString()}`)
console.log(`  Output:   ${outputFile}\n`)
