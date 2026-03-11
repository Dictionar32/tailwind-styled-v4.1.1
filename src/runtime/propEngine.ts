/**
 * tailwind-styled-v4 — PRO Prop Engine
 *
 * Converts React props → Tailwind class strings.
 * Supports responsive objects: p={{ sm: 2, md: 4, lg: 8 }}
 */

import { resolveResponsive } from "./responsiveEngine"

type PropResolver = (value: any) => string

const propMap: Record<string, PropResolver> = {

  // ── Padding ───────────────────────────────────────────
  p:   v => resolveResponsive("p", v),
  px:  v => resolveResponsive("px", v),
  py:  v => resolveResponsive("py", v),
  pt:  v => resolveResponsive("pt", v),
  pb:  v => resolveResponsive("pb", v),
  pl:  v => resolveResponsive("pl", v),
  pr:  v => resolveResponsive("pr", v),

  // ── Margin ────────────────────────────────────────────
  m:   v => resolveResponsive("m", v),
  mx:  v => resolveResponsive("mx", v),
  my:  v => resolveResponsive("my", v),
  mt:  v => resolveResponsive("mt", v),
  mb:  v => resolveResponsive("mb", v),
  ml:  v => resolveResponsive("ml", v),
  mr:  v => resolveResponsive("mr", v),

  // ── Gap / Space ───────────────────────────────────────
  gap:    v => resolveResponsive("gap", v),
  gapX:   v => resolveResponsive("gap-x", v),
  gapY:   v => resolveResponsive("gap-y", v),
  spaceX: v => resolveResponsive("space-x", v),
  spaceY: v => resolveResponsive("space-y", v),

  // ── Sizing ────────────────────────────────────────────
  w:    v => resolveResponsive("w", v),
  h:    v => resolveResponsive("h", v),
  size: v => resolveResponsive("size", v),
  minW: v => resolveResponsive("min-w", v),
  maxW: v => resolveResponsive("max-w", v),
  minH: v => resolveResponsive("min-h", v),
  maxH: v => resolveResponsive("max-h", v),

  // ── Colors ────────────────────────────────────────────
  bg:        v => resolveResponsive("bg", v),
  text:      v => resolveResponsive("text", v),
  border:    v => v === true ? "border" : resolveResponsive("border", v),
  ring:      v => v === true ? "ring" : resolveResponsive("ring", v),
  ringColor: v => resolveResponsive("ring", v),
  fill:      v => resolveResponsive("fill", v),
  stroke:    v => resolveResponsive("stroke", v),
  accent:    v => resolveResponsive("accent", v),
  caret:     v => resolveResponsive("caret", v),
  divide:    v => resolveResponsive("divide", v),

  // ── Typography ────────────────────────────────────────
  font:       v => resolveResponsive("font", v),
  fontSize:   v => resolveResponsive("text", v),
  leading:    v => resolveResponsive("leading", v),
  tracking:   v => resolveResponsive("tracking", v),
  align:      v => `text-${v}`,
  whitespace: v => `whitespace-${v}`,
  truncate:   v => v === true ? "truncate" : "",
  lineClamp:  v => `line-clamp-${v}`,

  // ── Flexbox ───────────────────────────────────────────
  flex:    v => v === true ? "flex" : v === false ? "" : resolveResponsive("flex", v),
  flexDir: v => `flex-${v}`,
  flexRow: v => v === true ? "flex-row" : "flex-col",
  flexCol: v => v === true ? "flex-col" : "flex-row",
  items:   v => resolveResponsive("items", v),
  justify: v => resolveResponsive("justify", v),
  content: v => resolveResponsive("content", v),
  wrap:    v => v === true ? "flex-wrap" : v === false ? "flex-nowrap" : `flex-${v}`,
  grow:    v => v === true ? "grow" : v === false ? "grow-0" : `grow-${v}`,
  shrink:  v => v === true ? "shrink" : v === false ? "shrink-0" : `shrink-${v}`,
  basis:   v => resolveResponsive("basis", v),
  self:    v => resolveResponsive("self", v),
  place:   v => resolveResponsive("place-items", v),

  // ── Grid ──────────────────────────────────────────────
  cols:     v => resolveResponsive("grid-cols", v),
  rows:     v => resolveResponsive("grid-rows", v),
  colSpan:  v => resolveResponsive("col-span", v),
  rowSpan:  v => resolveResponsive("row-span", v),
  colStart: v => `col-start-${v}`,
  colEnd:   v => `col-end-${v}`,
  rowStart: v => `row-start-${v}`,
  rowEnd:   v => `row-end-${v}`,

  // ── Layout ────────────────────────────────────────────
  display:   v => `${v}`,
  overflow:  v => resolveResponsive("overflow", v),
  overflowX: v => `overflow-x-${v}`,
  overflowY: v => `overflow-y-${v}`,
  pos:       v => `${v}`,
  position:  v => `${v}`,
  z:         v => resolveResponsive("z", v),
  top:       v => resolveResponsive("top", v),
  right:     v => resolveResponsive("right", v),
  bottom:    v => resolveResponsive("bottom", v),
  left:      v => resolveResponsive("left", v),
  inset:     v => resolveResponsive("inset", v),
  insetX:    v => resolveResponsive("inset-x", v),
  insetY:    v => resolveResponsive("inset-y", v),

  // ── Border & Outline ──────────────────────────────────
  rounded:      v => v === true ? "rounded" : resolveResponsive("rounded", v),
  roundedT:     v => resolveResponsive("rounded-t", v),
  roundedB:     v => resolveResponsive("rounded-b", v),
  roundedL:     v => resolveResponsive("rounded-l", v),
  roundedR:     v => resolveResponsive("rounded-r", v),
  borderWidth:  v => resolveResponsive("border", v),
  borderStyle:  v => `border-${v}`,
  outline:      v => v === "none" ? "outline-none" : `outline-${v}`,
  outlineColor: v => `outline-${v}`,

  // ── Visual Effects ────────────────────────────────────
  opacity:     v => resolveResponsive("opacity", v),
  shadow:      v => v === true ? "shadow" : resolveResponsive("shadow", v),
  shadowColor: v => `shadow-${v}`,
  blur:        v => v === true ? "blur" : resolveResponsive("blur", v),
  brightness:  v => resolveResponsive("brightness", v),
  contrast:    v => resolveResponsive("contrast", v),
  saturate:    v => resolveResponsive("saturate", v),
  grayscale:   v => v === true ? "grayscale" : "",
  invert:      v => v === true ? "invert" : "",
  backdrop:    v => resolveResponsive("backdrop-blur", v),

  // ── Transition & Animation ────────────────────────────
  transition: v => v === true ? "transition" : `transition-${v}`,
  duration:   v => resolveResponsive("duration", v),
  ease:       v => `ease-${v}`,
  delay:      v => resolveResponsive("delay", v),
  animate:    v => `animate-${v}`,

  // ── Interaction ───────────────────────────────────────
  cursor:  v => `cursor-${v}`,
  select:  v => `select-${v}`,
  pointer: v => v === true ? "pointer-events-auto" : "pointer-events-none",
  touch:   v => `touch-${v}`,

  // ── Accessibility ─────────────────────────────────────
  sr:      v => v === true ? "sr-only" : "not-sr-only",
  hidden:  v => v === true ? "hidden" : "",
  visible: v => v === true ? "visible" : "invisible",

  // ── Misc ─────────────────────────────────────────────
  aspect:    v => `aspect-${v}`,
  object:    v => `object-${v}`,
  scroll:    v => `scroll-${v}`,
  container: v => v === true ? "container" : "",
}

// All tw prop keys — used by shouldForwardProp to avoid leaking to DOM
export const TW_PROP_KEYS: ReadonlySet<string> = new Set(Object.keys(propMap))

/**
 * Extend the prop map at runtime (for plugins)
 */
export function registerProp(key: string, resolver: PropResolver): void {
  (propMap as Record<string, PropResolver>)[key] = resolver
  ;(TW_PROP_KEYS as Set<string>).add(key)
}

/**
 * Resolve all tw props from a component props object → class string
 */
export function resolveProps(props: Record<string, any>): string {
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
