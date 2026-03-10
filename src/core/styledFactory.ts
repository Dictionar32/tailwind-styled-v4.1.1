/**
 * tailwind-styled-v4 — Styled Factory
 *
 * Thin wrapper around styled-components that adds:
 *   - Automatic shouldForwardProp for tw props
 *   - Display name injection for React DevTools
 *   - SSR-compatible class generation
 *
 * Abstracts over styled-components internals so we can swap
 * the underlying CSS-in-JS library in future versions.
 */

import styled, { ThemeContext }    from "styled-components"
import type { JSX }                from "react"
import { TW_PROP_KEYS }            from "../runtime/propEngine"
import { componentName }           from "../utils/hash"

// Re-export for internal use
export { ThemeContext }

// ─────────────────────────────────────────────────────────────────────────────
// shouldForwardProp registry
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extra prop names that are variant/config keys, not DOM attributes.
 * These get filtered out by shouldForwardProp.
 */
const EXTRA_BLOCKED = new Set([
  // Common variant prop names developers use
  "variant", "size", "intent", "color", "shape", "tone", "weight",
  "hierarchy", "emphasis", "status", "appearance",
  // Internal tw keys
  "base", "as", "_ref",
])

/**
 * Determine if a prop should be forwarded to the DOM.
 * Blocks tw utility props and common variant props from leaking as HTML attributes.
 */
export function shouldForwardProp(prop: string): boolean {
  if (prop.startsWith("$"))     return true   // $ prefix = always forward (styled-components convention)
  if (EXTRA_BLOCKED.has(prop))  return false
  if (TW_PROP_KEYS.has(prop))   return false
  return true
}

/**
 * Add a custom prop name to the block list.
 * Useful for custom variant props not already in the list.
 *
 * @example
 * blockProp("hierarchy")   // <Button hierarchy="primary" /> won't pollute DOM
 */
export function blockProp(prop: string): void {
  EXTRA_BLOCKED.add(prop)
}

/**
 * Remove a prop from the block list (allow forwarding).
 */
export function allowProp(prop: string): void {
  EXTRA_BLOCKED.delete(prop)
  ;(TW_PROP_KEYS as Set<string>).delete(prop)
}

// ─────────────────────────────────────────────────────────────────────────────
// Factory
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Create a styled-components base with tw-aware shouldForwardProp.
 *
 * @param tag - HTML tag string or React component
 * @param classes - Optional base class string for display name generation
 */
export function styledFactory(tag: any, classes = ""): any {
  const base = styled(tag).withConfig({ shouldForwardProp })

  if (process.env.NODE_ENV !== "production" && typeof tag === "string" && classes) {
    // Inject display name for React DevTools
    const name = componentName(tag, classes)
    ;(base as any).displayName = name
  }

  return base
}

/**
 * Type-safe version for known HTML elements.
 */
export function styledElement<Tag extends keyof JSX.IntrinsicElements>(
  tag: Tag,
  classes = ""
): ReturnType<typeof styled.div> {
  return styledFactory(tag, classes) as ReturnType<typeof styled.div>
}
