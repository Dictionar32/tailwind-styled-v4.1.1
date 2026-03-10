/**
 * tailwind-styled-v4 — createComponent (PRO Engine)
 *
 * Core factory that wires together:
 *   - styled-components (theming, SSR, SC ecosystem)
 *   - propEngine     (inline prop → class)
 *   - variantEngine  (CVA-style variants)
 *   - compoundVariant engine
 *   - pluginEngine   (extensible via registerPlugin)
 *   - tailwind-merge (conflict-free class resolution)
 *   - shouldForwardProp (no tw props leaking to DOM)
 *
 * Supports two call signatures:
 *   createComponent("div", "p-4 bg-zinc-900")
 *   createComponent("button", { base, variants, compoundVariants, defaultVariants })
 *
 * Returns a component with .extend() for chaining.
 */

import styled from "styled-components"
import { twMerge } from "tailwind-merge"

import { resolveProps, TW_PROP_KEYS }  from "../runtime/propEngine"
import { resolveVariants }              from "../runtime/variantEngine"
import { resolveCompound }              from "../runtime/compoundVariant"
import { resolvePluginProps }           from "../plugins/pluginEngine"
import { templateParser }               from "./templateParser"
import type { ComponentConfig }         from "../types/component"

// ─────────────────────────────────────────────────────────────────────────────
// shouldForwardProp — keep tw-specific props out of the DOM
// ─────────────────────────────────────────────────────────────────────────────

/** Extra non-tw props that must also be filtered */
const EXTRA_FILTER = new Set([
  "variant", "size", "intent", "color", "shape", "tone",
])

function shouldForwardProp(prop: string): boolean {
  if (EXTRA_FILTER.has(prop)) return false
  if (TW_PROP_KEYS.has(prop)) return false
  return true
}

// ─────────────────────────────────────────────────────────────────────────────
// createComponent
// ─────────────────────────────────────────────────────────────────────────────

export function createComponent(
  tag: any,
  config: string | ComponentConfig
): any {
  const isString = typeof config === "string"

  const base             = isString ? (config as string)    : (config.base ?? "")
  const variants         = isString ? {}                     : (config.variants ?? {})
  const compoundVariants = isString ? []                     : (config.compoundVariants ?? [])
  const defaultVariants  = isString ? {}                     : (config.defaultVariants ?? {})

  // ── styled-components shell with shouldForwardProp ──────────────────────
  const BaseStyled = styled(tag).withConfig({
    shouldForwardProp,
  })<any>``

  // ── attrs() to merge all tw classes into className ───────────────────────
  const Component = styled(BaseStyled).attrs(
    (props: Record<string, any>) => {
      const propClasses     = resolveProps(props)
      const variantClasses  = resolveVariants(variants, props, defaultVariants)
      const compoundClasses = resolveCompound(compoundVariants, props)
      const pluginClasses   = resolvePluginProps(props)

      return {
        className: twMerge(
          base,
          variantClasses,
          compoundClasses,
          propClasses,
          pluginClasses,
          props.className
        ),
      }
    }
  )``

  // ── .extend() — chain extra classes onto a component ────────────────────
  ;(Component as any).extend = (
    strings: TemplateStringsArray,
    ...expr: any[]
  ) => {
    const extra = templateParser(strings, expr)
    return createComponent(Component, {
      // Carry over existing config (non-string branch)
      ...(isString ? {} : (config as ComponentConfig)),
      base: twMerge(base, extra),
    })
  }

  // ── .withVariants() — attach/merge new variants without re-typing ────────
  ;(Component as any).withVariants = (
    newConfig: Pick<ComponentConfig, "variants" | "compoundVariants" | "defaultVariants">
  ) => {
    return createComponent(tag, {
      base,
      variants:         { ...variants,         ...(newConfig.variants ?? {}) },
      compoundVariants: [ ...compoundVariants,  ...(newConfig.compoundVariants ?? []) ],
      defaultVariants:  { ...defaultVariants,   ...(newConfig.defaultVariants ?? {}) },
    })
  }

  return Component
}
