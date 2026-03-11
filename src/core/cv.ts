/**
 * tailwind-styled-v4 — cv() (Class Variants)
 *
 * A standalone CVA-compatible function that works without styled-components.
 * Perfect for headless UI, shadcn/ui, or any className-based component.
 *
 * @example
 * const buttonCv = cv({
 *   base: "inline-flex items-center rounded-lg font-medium transition",
 *   variants: {
 *     variant: {
 *       primary: "bg-blue-500 text-white hover:bg-blue-600",
 *       ghost:   "bg-transparent border hover:bg-zinc-800",
 *     },
 *     size: {
 *       sm: "h-8  px-3 text-sm",
 *       md: "h-10 px-4 text-sm",
 *       lg: "h-12 px-6 text-base",
 *     }
 *   },
 *   compoundVariants: [
 *     { variant: "primary", size: "lg", class: "shadow-lg shadow-blue-500/30" }
 *   ],
 *   defaultVariants: { variant: "primary", size: "md" }
 * })
 *
 * // Usage in a component:
 * buttonCv({ variant: "ghost", size: "sm" })
 * // → "inline-flex items-center ... bg-transparent border hover:bg-zinc-800 h-8 px-3 text-sm"
 */

import { twMerge } from "tailwind-merge"

import { resolveVariants } from "../runtime/variantEngine"
import { resolveCompound }  from "../runtime/compoundVariant"
import type { ComponentConfig } from "../types/component"

type CvProps<V extends Record<string, Record<string, string>>> = {
  [K in keyof V]?: keyof V[K]
} & { className?: string }

export function cv<V extends Record<string, Record<string, string>>>(
  config: {
    base?: string
    variants?: V
    compoundVariants?: Array<{ class?: string; className?: string; [key: string]: any }>
    defaultVariants?: { [K in keyof V]?: keyof V[K] }
  }
) {
  const {
    base = "",
    variants = {} as V,
    compoundVariants = [],
    defaultVariants = {} as any,
  } = config

  return function (props?: CvProps<V>): string {
    const merged = { ...(defaultVariants as any), ...(props ?? {}) }

    const variantClasses  = resolveVariants(variants as any, merged)
    const compoundClasses = resolveCompound(compoundVariants, merged)

    return twMerge(base, variantClasses, compoundClasses, props?.className)
  }
}
