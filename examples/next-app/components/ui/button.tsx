/**
 * components/ui/button.tsx — shadcn/ui Button
 *
 * Contoh integrasi tailwind-styled-v4 dengan shadcn/ui pattern.
 *
 * Perbedaan dari shadcn default:
 *   1. Pakai cv() dari tailwind-styled-v4 (bukan cva dari class-variance-authority)
 *   2. TwButton = withTw(Button) untuk responsive props di atas shadcn Button
 *   3. Fully compatible dengan shadcn API (variant, size, asChild)
 */

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cv, withTw } from "tailwind-styled-v4"
import { cn } from "@/lib/utils"

// ── 1. Class variants via cv() ────────────────────────────────────────────────

export const buttonVariants = cv({
  base: [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",
    "rounded-md text-sm font-medium select-none",
    "ring-offset-background transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    "active:scale-[0.98]",
  ].join(" "),
  variants: {
    variant: {
      default:     "bg-primary text-primary-foreground hover:bg-primary/90",
      destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
      outline:     "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
      secondary:   "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      ghost:       "hover:bg-accent hover:text-accent-foreground",
      link:        "text-primary underline-offset-4 hover:underline",
      // Extra variants dari tailwind-styled-v4
      brand:       "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/25",
      dark:        "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 border border-zinc-700",
    },
    size: {
      default: "h-10 px-4 py-2",
      sm:      "h-9  rounded-md px-3",
      lg:      "h-11 rounded-md px-8",
      xl:      "h-12 rounded-md px-10 text-base",
      icon:    "h-10 w-10",
    },
  },
  defaultVariants: {
    variant: "default",
    size:    "default",
  },
})

// ── 2. Props type ─────────────────────────────────────────────────────────────

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:  keyof typeof buttonVariants extends (...args: any[]) => any
    ? Parameters<typeof buttonVariants>[0]["variant"]
    : string
  size?:     string
  asChild?:  boolean
}

// ── 3. Base shadcn Button ─────────────────────────────────────────────────────

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

// ── 4. TwButton = withTw(Button) ──────────────────────────────────────────────
// Adds responsive props on top of shadcn Button:
// <TwButton p={4} m={2} variant="brand" size="lg">Click</TwButton>

export const TwButton = withTw(Button)

export { Button }
