/**
 * tailwind-styled-v4 — withTw() HOC
 *
 * Higher-order component that injects tw prop support into ANY existing
 * React component — without requiring it to be rebuilt with tw.tag.
 *
 * Useful for:
 *   - Third-party components (e.g. shadcn/ui, Radix UI primitives)
 *   - Legacy components you don't own
 *   - Any component that already accepts className
 *
 * @example
 * import { Button } from "@/components/ui/button"    // shadcn Button
 * import { withTw } from "tailwind-styled-v4"
 *
 * const TwButton = withTw(Button)
 *
 * // Now supports all tw props:
 * <TwButton p={4} rounded="xl" variant="primary" size="lg" />
 * // → <Button className="p-4 rounded-xl" variant="primary" size="lg" />
 *
 * // Or as tagged template:
 * const StyledButton = withTw(Button, "px-4 py-2 bg-blue-500")
 */

import React, { forwardRef } from "react"
import { twMerge }            from "tailwind-merge"

import { resolveProps, TW_PROP_KEYS } from "../runtime/propEngine"
import { resolvePluginProps }          from "../plugins/pluginEngine"

export interface WithTwOptions {
  /** Extra base classes always applied */
  base?: string
  /** Forward ref to underlying component */
  forwardRef?: boolean
  /** Display name for DevTools */
  displayName?: string
}

/**
 * Wrap any component with tw prop support.
 * The wrapped component will accept all tw props (p, m, bg, text, etc.)
 * and merge them into className before forwarding to the inner component.
 */
export function withTw<T extends { className?: string; ref?: any }>(
  Component: React.ComponentType<T>,
  baseOrOpts: string | WithTwOptions = ""
): React.ComponentType<T & Record<string, any>> {
  const base = typeof baseOrOpts === "string"
    ? baseOrOpts
    : (baseOrOpts.base ?? "")

  const displayName = typeof baseOrOpts === "object"
    ? (baseOrOpts.displayName ?? `withTw(${Component.displayName ?? Component.name ?? "Component"})`)
    : `withTw(${Component.displayName ?? Component.name ?? "Component"})`

  const WrappedComponent = forwardRef<any, T & Record<string, any>>(
    (props, ref) => {
      const twProps:  Record<string, any> = {}
      const restProps: Record<string, any> = {}

      // Split tw props from rest
      for (const key in props) {
        if (TW_PROP_KEYS.has(key)) {
          twProps[key] = (props as any)[key]
        } else {
          restProps[key] = (props as any)[key]
        }
      }

      const propClasses   = resolveProps(twProps)
      const pluginClasses = resolvePluginProps(twProps)

      const mergedClassName = twMerge(
        base,
        propClasses,
        pluginClasses,
        props.className
      )

      return React.createElement(Component, {
        ...restProps,
        ref,
        className: mergedClassName,
      } as any)
    }
  )

  WrappedComponent.displayName = displayName

  return WrappedComponent as any
}

/**
 * Attach tw prop support directly to a component (mutation-based, lighter weight).
 * Returns the same component reference with extended className logic.
 * Prefer withTw() for purity; use attachTw() when ref identity matters.
 */
export function attachTw<T extends { className?: string }>(
  Component: React.ComponentType<T>,
  base = ""
): React.ComponentType<T & Record<string, any>> {
  return withTw(Component, base)
}
