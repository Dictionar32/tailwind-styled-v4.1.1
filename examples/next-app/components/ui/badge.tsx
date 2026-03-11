/**
 * components/ui/badge.tsx — shadcn/ui Badge via cv()
 */
import * as React from "react"
import { cv } from "tailwind-styled-v4"
import { cn } from "@/lib/utils"

export const badgeVariants = cv({
  base: "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  variants: {
    variant: {
      default:     "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
      secondary:   "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
      destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
      outline:     "text-foreground",
      // Dark theme extras
      blue:   "border-transparent bg-blue-900/40 text-blue-300 ring-1 ring-inset ring-blue-700/30",
      green:  "border-transparent bg-green-900/40 text-green-300 ring-1 ring-inset ring-green-700/30",
      red:    "border-transparent bg-red-900/40 text-red-300 ring-1 ring-inset ring-red-700/30",
      yellow: "border-transparent bg-yellow-900/40 text-yellow-300 ring-1 ring-inset ring-yellow-700/30",
      purple: "border-transparent bg-purple-900/40 text-purple-300 ring-1 ring-inset ring-purple-700/30",
      zinc:   "border-zinc-700/50 bg-zinc-800 text-zinc-300",
    },
    size: {
      sm: "px-2 py-0 text-xs",
      md: "px-2.5 py-0.5 text-xs",
      lg: "px-3 py-1 text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: string
  size?: string
}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
}

export { Badge }
