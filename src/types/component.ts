/**
 * tailwind-styled-v4 — Component Types
 */

import type { VariantMap, CompoundVariant } from "./variants"

export interface ComponentConfig {
  /** Base Tailwind classes always applied */
  base?: string
  /** Variant definitions */
  variants?: VariantMap
  /** Classes applied when multiple variants match simultaneously */
  compoundVariants?: CompoundVariant[]
  /** Fallback variant values when props are omitted */
  defaultVariants?: Record<string, string>
}

export type StyledComponentProps<V extends VariantMap = Record<string, never>> = {
  className?: string
  children?: React.ReactNode
} & {
  [K in keyof V]?: keyof V[K] extends string ? keyof V[K] : never
} & Record<string, any>

/** Props for the tw.extend API */
export interface ExtendableComponent {
  extend(strings: TemplateStringsArray, ...expr: any[]): any
}
