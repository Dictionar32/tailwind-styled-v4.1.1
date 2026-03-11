/**
 * tailwind-styled-v4 — tw Proxy (PRO)
 *
 * The main entry point. Returns a Proxy that intercepts HTML tag access
 * and supports two syntaxes:
 *
 * ① Template literal (simple):
 *    const Box = tw.div`p-4 bg-zinc-900 rounded-xl`
 *
 * ② Object config (full control):
 *    const Button = tw.button({
 *      base: "px-4 py-2 rounded-lg font-medium",
 *      variants: {
 *        variant: { primary: "bg-blue-500 text-white", ghost: "bg-transparent" },
 *        size:    { sm: "h-8 text-sm", lg: "h-12 text-base" }
 *      },
 *      compoundVariants: [
 *        { variant: "primary", size: "lg", class: "shadow-lg shadow-blue-500/40" }
 *      ],
 *      defaultVariants: { variant: "primary", size: "sm" }
 *    })
 *
 * ③ Extend existing components:
 *    const Card = tw.div`p-6 rounded-2xl bg-zinc-900`
 *    const HeroCard = Card.extend`border border-zinc-700 shadow-xl`
 *
 * ④ Wrap existing styled / React components:
 *    const StyledLink = tw(Link)`underline text-blue-400`
 */

import { createComponent } from "./createComponent"
import { templateParser }  from "./templateParser"
import type { ComponentConfig } from "../types/component"

type TemplateLiteralCall = (strings: TemplateStringsArray, ...expr: any[]) => any
type ConfigCall          = (config: ComponentConfig) => any
type TwTag               = TemplateLiteralCall & ConfigCall

// ─────────────────────────────────────────────────────────────────────────────
// tw proxy
// ─────────────────────────────────────────────────────────────────────────────

function makeTag(tag: any): TwTag {
  return function (
    stringsOrConfig: TemplateStringsArray | ComponentConfig,
    ...expr: any[]
  ): any {
    // Object config API
    if (
      !Array.isArray(stringsOrConfig) &&
      typeof stringsOrConfig === "object" &&
      stringsOrConfig !== null
    ) {
      return createComponent(tag, stringsOrConfig as ComponentConfig)
    }

    // Template literal API
    const base = templateParser(
      stringsOrConfig as TemplateStringsArray,
      expr
    )
    return createComponent(tag, base)
  } as TwTag
}

export const tw = new Proxy(
  // Also callable as tw(Component)`classes` to wrap any component
  function (component: any) {
    return makeTag(component)
  } as any,
  {
    get(_target, tag: string) {
      return makeTag(tag)
    },
  }
) as Record<string, TwTag> & ((component: any) => TwTag)
