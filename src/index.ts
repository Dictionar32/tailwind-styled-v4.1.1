/**
 * tailwind-styled-v4 — PRO Engine
 *
 * The complete public API. Import everything from this single entrypoint.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * QUICK START
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * Template literal (simple):
 *   const Box = tw.div`p-4 bg-zinc-900 rounded-xl`
 *
 * Object config with variants (full power):
 *   const Button = tw.button({
 *     base: "px-4 py-2 rounded-lg font-medium transition",
 *     variants: {
 *       variant: { primary: "bg-blue-500 text-white", ghost: "border" },
 *       size:    { sm: "h-8 text-sm", lg: "h-12 text-base" }
 *     },
 *     compoundVariants: [{ variant:"primary", size:"lg", class:"shadow-lg" }],
 *     defaultVariants:  { variant: "primary", size: "md" }
 *   })
 *
 * Extend existing components:
 *   const HeroCard = Card.extend`shadow-2xl ring-1 ring-zinc-700`
 *
 * Wrap any component (shadcn, Radix, etc.):
 *   const TwButton = withTw(Button, "px-4 py-2")
 *   const TwButton = tw(Button)`px-4 py-2`
 *
 * Standalone class variants (shadcn/headless compatible):
 *   const buttonCv = cv({ base: "...", variants: {...} })
 *   buttonCv({ variant: "primary" }) → "..."
 *
 * Zero-runtime (Next.js — next.config.ts):
 *   import { withTailwindStyled } from "tailwind-styled-v4/compiler"
 *   export default withTailwindStyled({ mode: "zero-runtime" })({ ...nextConfig })
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ── Core ──────────────────────────────────────────────────────────────────────
export { tw }              from "./core/twProxy"
export { cv }              from "./core/cv"
export { withTw, attachTw } from "./core/withTw"
export { createComponent } from "./core/createComponent"
export { cls }             from "./core/templateParser"

// ── Plugins ───────────────────────────────────────────────────────────────────
export { registerPlugin }      from "./plugins/registerPlugin"
export { loadBuiltinPlugins }  from "./plugins/builtinPlugins"
export { listPlugins, getPlugin } from "./plugins/pluginEngine"

// ── Runtime ───────────────────────────────────────────────────────────────────
export { resolveProps, registerProp, TW_PROP_KEYS } from "./runtime/propEngine"
export { resolveResponsive }  from "./runtime/responsiveEngine"
export { resolveVariants }    from "./runtime/variantEngine"
export { resolveCompound }    from "./runtime/compoundVariant"
export { resolveClasses }     from "./runtime/classResolver"

// ── Theme ─────────────────────────────────────────────────────────────────────
export {
  setTheme,
  replaceTheme,
  getTheme,
  getThemeNamespace,
  resetTheme,
  onThemeChange,
  resolveThemeToken,
  isThemeToken,
} from "./theme/themeStore"

export { resolveToken, resolveColor, resolveSpacing, resolveRadius } from "./theme/tokenResolver"
export { loadDefaultTheme, loadDarkTheme }                           from "./theme/defaultTheme"

// ── Styled Factory ────────────────────────────────────────────────────────────
export { styledFactory, shouldForwardProp, blockProp, allowProp } from "./core/styledFactory"

// ── Utils ─────────────────────────────────────────────────────────────────────
export { mergeClasses }                                       from "./utils/merge"
export { parseClassString, normalizeClasses, splitModifiers,
         isValidClass, getModifier, stripModifier,
         groupByModifier }                                    from "./utils/classParser"
export { cx, cxm }                                           from "./utils/cx"
export { hashClass, hashNumber, componentName }              from "./utils/hash"
export { isObject }                                          from "./utils/isObject"

// ── Types ─────────────────────────────────────────────────────────────────────
export type { TailwindClass }        from "./types/tailwind.generated"
export type { ComponentConfig, StyledComponentProps, ExtendableComponent } from "./types/component"
export type { VariantMap, CompoundVariant, VariantValues }  from "./types/variants"
export type { PropMap, PropResolver }                        from "./types/props"
export type { TailwindPlugin }                              from "./plugins/pluginEngine"
export type { TailwindTheme, ThemeListener }                from "./theme/themeStore"
export type { FullTheme, ThemeColors, ThemeSpacing, ThemeRadius } from "./types/theme"
export type { TransformOptions, TransformResult }           from "./compiler/transformTw"
