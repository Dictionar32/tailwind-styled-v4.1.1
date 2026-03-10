# shadcn/ui Integration

tailwind-styled-v4 dirancang agar bekerja sempurna dengan shadcn/ui.

## Pattern 1: cv() sebagai pengganti cva()

shadcn/ui default pakai `cva` dari `class-variance-authority`. Ganti langsung dengan `cv()`:

```tsx
// components/ui/button.tsx
import { cv } from "tailwind-styled-v4"
// bukan: import { cva } from "class-variance-authority"

export const buttonVariants = cv({
  base: "inline-flex items-center justify-center rounded-md text-sm font-medium ...",
  variants: {
    variant: {
      default:     "bg-primary text-primary-foreground hover:bg-primary/90",
      destructive: "bg-destructive text-destructive-foreground",
      outline:     "border border-input bg-background hover:bg-accent",
      ghost:       "hover:bg-accent hover:text-accent-foreground",
    },
    size: {
      default: "h-10 px-4 py-2",
      sm:      "h-9 rounded-md px-3",
      lg:      "h-11 rounded-md px-8",
      icon:    "h-10 w-10",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})
```

`cv()` adalah drop-in replacement — API identik dengan `cva()`.

## Pattern 2: withTw() untuk responsive props

Wrap shadcn Button dengan `withTw()` untuk mendapatkan tw props:

```tsx
import { Button } from "@/components/ui/button"
import { withTw } from "tailwind-styled-v4"

const TwButton = withTw(Button)

// Sekarang mendukung tw props DAN shadcn props
<TwButton
  variant="default"   // ← shadcn prop
  size="lg"           // ← shadcn prop
  p={4}               // ← tw prop
  rounded="xl"        // ← tw prop
  mt={6}              // ← tw prop
>
  Click me
</TwButton>
```

## Pattern 3: tw(Component) syntax

```tsx
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { tw } from "tailwind-styled-v4"

// Wrap dengan template literal classes
const SearchInput = tw(Input)`ring-blue-500 focus:ring-2 w-full`
const NavLink     = tw(Link)`text-zinc-400 hover:text-zinc-100 transition-colors`

// Usage
<SearchInput placeholder="Search..." />
<NavLink href="/docs">Documentation</NavLink>
```

## Pattern 4: Radix UI primitives

```tsx
import * as Dialog from "@radix-ui/react-dialog"
import { tw } from "tailwind-styled-v4"

const DialogOverlay = tw(Dialog.Overlay)`
  fixed inset-0 z-50 bg-black/60 backdrop-blur-sm
  data-[state=open]:animate-in data-[state=closed]:animate-out
  data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0
`

const DialogContent = tw(Dialog.Content)`
  fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
  z-50 w-full max-w-lg
  bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl
`
```

## lib/utils.ts — cn() helper

```ts
// lib/utils.ts
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
```

## Instalasi shadcn/ui

```bash
npx shadcn@latest init

# Install individual components
npx shadcn@latest add button card badge input dialog
```

Setelah instalasi, bisa langsung replace `cva` import dengan `cv` dari tailwind-styled-v4.
