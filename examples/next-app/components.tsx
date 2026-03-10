/**
 * tailwind-styled-v4 — Complete Next.js Example
 *
 * Covers all PRO Engine features. Copy-paste ready.
 * Stack: Next.js 16 · React 19 · Tailwind CSS v4 · styled-components v6 · shadcn/ui
 */

"use client"

import { tw, cv, withTw, cls, loadDefaultTheme, registerPlugin } from "tailwind-styled-v4"
import type { ComponentConfig } from "tailwind-styled-v4"

// ── Load theme once (move to layout.tsx in real app) ────────────────────────
loadDefaultTheme()

// ─────────────────────────────────────────────────────────────────────────────
// 1. Template Literal — simplest syntax
// ─────────────────────────────────────────────────────────────────────────────

const Box     = tw.div`p-4 bg-zinc-900 rounded-xl border border-zinc-800`
const Stack   = tw.div`flex flex-col gap-4`
const Row     = tw.div`flex flex-row gap-4 items-center`
const Section = tw.section`w-full max-w-7xl mx-auto px-4 py-16`
const Divider = tw.hr`border-0 border-t border-zinc-800`

// ─────────────────────────────────────────────────────────────────────────────
// 2. Object Config — full variant + compound variant system
// ─────────────────────────────────────────────────────────────────────────────

const buttonConfig: ComponentConfig = {
  base: [
    "inline-flex items-center justify-center gap-2",
    "rounded-lg font-medium select-none",
    "transition-all duration-200 ease-in-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950",
    "disabled:pointer-events-none disabled:opacity-50",
    "active:scale-95",
  ].join(" "),
  variants: {
    variant: {
      primary:   "bg-blue-600 text-white hover:bg-blue-700 ring-blue-500",
      secondary: "bg-zinc-800 text-zinc-100 hover:bg-zinc-700 ring-zinc-500",
      ghost:     "bg-transparent text-zinc-300 hover:bg-zinc-800/80 border border-zinc-700",
      danger:    "bg-red-600 text-white hover:bg-red-700 ring-red-500",
      link:      "bg-transparent text-blue-400 hover:text-blue-300 underline-offset-4 hover:underline p-0 h-auto",
    },
    size: {
      xs: "h-7  px-2.5 text-xs gap-1",
      sm: "h-8  px-3   text-sm gap-1.5",
      md: "h-10 px-4   text-sm gap-2",
      lg: "h-12 px-6   text-base gap-2.5",
      xl: "h-14 px-8   text-lg  gap-3",
    },
    fullWidth: {
      true:  "w-full",
      false: "w-auto",
    },
    loading: {
      true:  "cursor-wait",
      false: "",
    },
  },
  compoundVariants: [
    { variant: "primary",   size: "lg", class: "shadow-lg shadow-blue-600/30" },
    { variant: "primary",   size: "xl", class: "shadow-xl shadow-blue-600/40" },
    { variant: "danger",    size: "lg", class: "shadow-lg shadow-red-600/30"  },
    { variant: "ghost",     size: "sm", class: "opacity-90" },
    { variant: "secondary", size: "xs", class: "text-zinc-400" },
  ],
  defaultVariants: {
    variant:   "primary",
    size:      "md",
    fullWidth: "false",
    loading:   "false",
  },
}

const Button = tw.button(buttonConfig)

// ─────────────────────────────────────────────────────────────────────────────
// 3. Card variants
// ─────────────────────────────────────────────────────────────────────────────

const Card = tw.div({
  base: "rounded-2xl border transition-colors",
  variants: {
    variant: {
      default:  "bg-zinc-900 border-zinc-800",
      elevated: "bg-zinc-900 border-zinc-700 shadow-xl shadow-black/30",
      outline:  "bg-transparent border-zinc-700",
      ghost:    "bg-zinc-900/50 border-transparent backdrop-blur-sm",
    },
    padding: {
      none: "p-0",
      sm:   "p-4",
      md:   "p-6",
      lg:   "p-8",
    },
  },
  defaultVariants: { variant: "default", padding: "md" },
})

// ─────────────────────────────────────────────────────────────────────────────
// 4. .extend() — chain extra classes onto existing components
// ─────────────────────────────────────────────────────────────────────────────

const HeroCard     = Card.extend`ring-1 ring-zinc-700/50 shadow-2xl shadow-black/50`
const FeaturedCard = Card.extend`border-blue-500/30 bg-blue-950/20`

// ─────────────────────────────────────────────────────────────────────────────
// 5. Responsive prop system
// ─────────────────────────────────────────────────────────────────────────────

function ResponsiveDemo() {
  return (
    <div>
      {/* Responsive padding */}
      <Box p={{ base: 2, sm: 4, md: 6, lg: 8 }}>
        Responsive padding
      </Box>

      {/* Responsive grid: 1 col mobile → 2 tablet → 3 desktop */}
      <Box
        display="grid"
        cols={{ base: 1, sm: 2, lg: 3 }}
        gap={{ base: 3, md: 4, lg: 6 }}
      >
        <Card>A</Card>
        <Card>B</Card>
        <Card>C</Card>
      </Box>

      {/* Responsive width */}
      <Box w={{ base: "full", md: "1/2", lg: "1/3" }} mx="auto">
        Responsive width
      </Box>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. cv() — standalone class variants (shadcn/ui compatible)
// ─────────────────────────────────────────────────────────────────────────────

const badgeCv = cv({
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
  variants: {
    color: {
      blue:    "bg-blue-900/30  text-blue-300  ring-blue-700/30",
      green:   "bg-green-900/30 text-green-300 ring-green-700/30",
      red:     "bg-red-900/30   text-red-300   ring-red-700/30",
      yellow:  "bg-yellow-900/30 text-yellow-300 ring-yellow-700/30",
      zinc:    "bg-zinc-800     text-zinc-300  ring-zinc-700/30",
    },
    size: {
      sm: "px-2   py-0    text-xs",
      md: "px-2.5 py-0.5  text-xs",
      lg: "px-3   py-1    text-sm",
    },
  },
  defaultVariants: { color: "zinc", size: "md" }
})

// Usage: <span className={badgeCv({ color: "blue" })}>New</span>
// Works with any component that accepts className (shadcn, Radix, etc.)

// ─────────────────────────────────────────────────────────────────────────────
// 7. Custom Plugin — glass morphism
// ─────────────────────────────────────────────────────────────────────────────

registerPlugin({
  name: "glass",
  props: {
    glass: v => v === true
      ? "bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
      : `bg-${String(v)}/5 backdrop-blur-xl border border-${String(v)}/10`,
    frosted: v => v === true
      ? "bg-white/10 backdrop-blur-md saturate-150"
      : "",
    noise: v => v === true
      ? "after:absolute after:inset-0 after:bg-[url(/noise.png)] after:opacity-5 after:mix-blend-overlay"
      : "",
  }
})

registerPlugin({
  name: "gradient-text",
  props: {
    gradientText: v => typeof v === "string"
      ? `bg-gradient-to-r ${v} bg-clip-text text-transparent`
      : "bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent",
  }
})

// ─────────────────────────────────────────────────────────────────────────────
// 8. withTw() — wrap shadcn/ui or Radix primitives
// ─────────────────────────────────────────────────────────────────────────────

// import { Input } from "@/components/ui/input"  // shadcn
// const TwInput = withTw(Input, "ring-blue-500 focus:ring-2")
// <TwInput p={3} rounded="lg" />

// import { Link } from "next/link"
// const NavLink = tw(Link)`text-zinc-400 hover:text-zinc-100 transition-colors`

// ─────────────────────────────────────────────────────────────────────────────
// 9. cls() — tagged template for static class strings
// ─────────────────────────────────────────────────────────────────────────────

const headingClasses = cls`
  text-3xl font-bold tracking-tight
  text-zinc-50
  leading-tight
`
// → "text-3xl font-bold tracking-tight text-zinc-50 leading-tight"

// ─────────────────────────────────────────────────────────────────────────────
// 10. Demo Page
// ─────────────────────────────────────────────────────────────────────────────

export default function DemoPage() {
  return (
    <Section>
      <Stack gap={8}>

        {/* Hero */}
        <HeroCard>
          <Stack gap={3}>
            <h1 className={headingClasses}>tailwind-styled-v4 PRO</h1>
            <p className={badgeCv({ color: "blue" })}>v1.0.0 · Zero Runtime</p>
          </Stack>
        </HeroCard>

        <Divider />

        {/* Buttons */}
        <Stack gap={3}>
          <Row>
            <Button variant="primary"   size="sm">Primary SM</Button>
            <Button variant="primary"   size="md">Primary MD</Button>
            <Button variant="primary"   size="lg">Primary LG</Button>
            <Button variant="primary"   size="xl">Primary XL</Button>
          </Row>
          <Row>
            <Button variant="secondary" size="md">Secondary</Button>
            <Button variant="ghost"     size="md">Ghost</Button>
            <Button variant="danger"    size="md">Danger</Button>
            <Button variant="link"      size="md">Link</Button>
          </Row>
          <Button variant="primary" size="md" fullWidth="true">Full Width</Button>
        </Stack>

        <Divider />

        {/* Cards */}
        <Row gap={4}>
          <Card variant="default">Default</Card>
          <Card variant="elevated">Elevated</Card>
          <Card variant="outline">Outline</Card>
          <FeaturedCard>Featured</FeaturedCard>
        </Row>

        <Divider />

        {/* Responsive */}
        <ResponsiveDemo />

        {/* Glass morphism (custom plugin) */}
        <Box glass rounded="xl" p={6}>
          <p className="text-zinc-300">Glass morphism via plugin</p>
        </Box>

      </Stack>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 11. next.config.ts usage (zero-runtime)
// ─────────────────────────────────────────────────────────────────────────────

/*
// next.config.ts
import { withTailwindStyled } from "tailwind-styled-v4/compiler"

const nextConfig = withTailwindStyled({
  mode: "zero-runtime",     // "runtime" in dev, "zero-runtime" in prod
  addDataAttr: true,         // data-tw="tw-3f2a1" for devtools
  generateHash: true,
  generateSafelist: true,    // auto-generate tailwind.safelist.json
  scanDirs: ["src", "app", "components"],
})({
  experimental: { reactCompiler: true },
})

export default nextConfig
*/

// ─────────────────────────────────────────────────────────────────────────────
// 12. vite.config.ts usage
// ─────────────────────────────────────────────────────────────────────────────

/*
// vite.config.ts
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { tailwindStyledPlugin } from "tailwind-styled-v4/compiler"

export default defineConfig({
  plugins: [
    react(),
    tailwindStyledPlugin({
      mode: "zero-runtime",
      addDataAttr: true,
      generateSafelist: true,
    }),
  ],
})
*/
