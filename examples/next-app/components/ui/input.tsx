/**
 * components/ui/input.tsx — shadcn/ui Input + withTw() integration
 *
 * TwInput = withTw(Input) → mendukung semua tw props:
 * <TwInput p={3} rounded="lg" w="full" placeholder="Search..." />
 */
import * as React from "react"
import { withTw } from "tailwind-styled-v4"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm",
          "ring-offset-background",
          "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          // Dark theme default
          "border-zinc-700 bg-zinc-900 text-zinc-50 placeholder:text-zinc-500",
          "focus-visible:ring-blue-500 focus-visible:border-blue-500",
          "hover:border-zinc-600 transition-colors",
          // Error state
          error && "border-red-500 focus-visible:ring-red-500",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

// withTw() → adds responsive tw props on top of Input
export const TwInput = withTw(Input)

export { Input }
