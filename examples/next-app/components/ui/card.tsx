/**
 * components/ui/card.tsx — shadcn/ui Card + tw variant system
 *
 * Dual API:
 *   1. Shadcn-style: <Card>...</Card> dengan sub-components
 *   2. tw-style:     <TwCard variant="elevated" p={8}>...</TwCard>
 */

import * as React from "react"
import { tw, cv, withTw } from "tailwind-styled-v4"
import { cn } from "@/lib/utils"

// ── 1. shadcn/ui Card sub-components ─────────────────────────────────────────

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("rounded-xl border bg-card text-card-foreground shadow", className)}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("font-semibold leading-none tracking-tight", className)}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
))
CardFooter.displayName = "CardFooter"

// ── 2. tw-style Card dengan full variant system ───────────────────────────────

export const TwCard = tw.div({
  base: "rounded-2xl border transition-colors duration-200",
  variants: {
    variant: {
      default:  "bg-zinc-900 border-zinc-800",
      elevated: "bg-zinc-900 border-zinc-700 shadow-xl shadow-black/30",
      outline:  "bg-transparent border-zinc-700",
      ghost:    "bg-zinc-900/50 border-transparent backdrop-blur-sm",
      glass:    "bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl",
      brand:    "bg-blue-950/30 border-blue-800/30",
    },
    padding: {
      none: "p-0",
      xs:   "p-3",
      sm:   "p-4",
      md:   "p-6",
      lg:   "p-8",
      xl:   "p-10",
    },
  },
  compoundVariants: [
    { variant: "elevated", padding: "lg", class: "ring-1 ring-zinc-700/50" },
    { variant: "brand",    padding: "md", class: "ring-1 ring-blue-700/20" },
  ],
  defaultVariants: { variant: "default", padding: "md" },
})

export const TwCardHeader = tw.div`flex flex-col gap-1.5 pb-4`
export const TwCardTitle  = tw.h3`text-lg font-semibold text-zinc-50 tracking-tight`
export const TwCardBody   = tw.div`text-sm text-zinc-400 leading-relaxed`
export const TwCardFooter = tw.div`flex items-center gap-3 pt-4 border-t border-zinc-800`

export {
  Card, CardHeader, CardTitle,
  CardDescription, CardContent, CardFooter,
}
