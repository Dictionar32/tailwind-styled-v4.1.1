/**
 * tailwind-styled-v4 — Variant Types
 */

export type VariantValues = Record<string, string>
export type VariantMap    = Record<string, VariantValues>

export type CompoundVariant = {
  class?: string
  className?: string
  [key: string]: any
}

/** Internal alias */
export type VariantConfig = VariantMap
