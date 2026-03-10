/**
 * tailwind-styled-v4 — Class Resolver
 *
 * Central resolver that combines all engines into a final className string.
 * Uses tailwind-merge to resolve class conflicts correctly.
 */

import { twMerge } from "tailwind-merge"

import { resolveProps } from "./propEngine"
import { resolveVariants } from "./variantEngine"
import { resolveCompound } from "./compoundVariant"
import { resolvePluginProps } from "../plugins/pluginEngine"
import type { VariantMap, CompoundVariant } from "../types/variants"

export interface ResolveConfig {
  base: string
  variants?: VariantMap
  compoundVariants?: CompoundVariant[]
  defaultVariants?: Record<string, string>
}

export function resolveClasses(
  config: ResolveConfig,
  props: Record<string, any>
): string {
  const {
    base,
    variants = {},
    compoundVariants = [],
    defaultVariants = {}
  } = config

  const propClasses      = resolveProps(props)
  const variantClasses   = resolveVariants(variants, props, defaultVariants)
  const compoundClasses  = resolveCompound(compoundVariants, props)
  const pluginClasses    = resolvePluginProps(props)

  return twMerge(
    base,
    variantClasses,
    compoundClasses,
    propClasses,
    pluginClasses,
    props.className
  )
}
