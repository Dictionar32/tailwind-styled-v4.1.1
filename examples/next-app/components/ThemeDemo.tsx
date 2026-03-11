/**
 * ThemeDemo.tsx — Demonstrasi theme/token system
 *
 * Menunjukkan bagaimana setTheme() + loadDefaultTheme() + loadDarkTheme()
 * bekerja secara live dengan interaktif color switching.
 */
"use client"

import React, { useState } from "react"
import {
  tw, setTheme, getTheme, loadDefaultTheme, loadDarkTheme,
} from "tailwind-styled-v4"
import { DemoSection } from "./DemoSection"

// ── Styled components ─────────────────────────────────────────────────────────

const Grid = tw.div`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3`

const TokenCard = tw.div({
  base: "rounded-xl p-3 border text-xs font-mono",
  variants: {
    type: {
      color:   "border-zinc-700 bg-zinc-800/50",
      spacing: "border-blue-900/40 bg-blue-950/20",
      radius:  "border-violet-900/40 bg-violet-950/20",
    },
  },
  defaultVariants: { type: "color" },
})

const TokenName  = tw.div`text-zinc-400 mb-2`
const TokenValue = tw.div`text-zinc-100 font-medium text-sm`

const ColorSwatch = tw.div`w-full h-8 rounded-md mb-2`

// ── Theme presets ─────────────────────────────────────────────────────────────

type ThemePreset = "default" | "dark" | "custom"

const presets: Record<ThemePreset, () => void> = {
  default: loadDefaultTheme,
  dark: loadDarkTheme,
  custom: () => setTheme({
    colors: {
      primary:  "violet-600",
      secondary: "pink-600",
      surface:  "slate-900",
    },
    radius: { card: "3xl", button: "full" },
  }),
}

const PresetButton = tw.button({
  base: "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
  variants: {
    active: {
      true:  "bg-blue-600 text-white border-blue-500",
      false: "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700 hover:text-zinc-200",
    },
  },
  defaultVariants: { active: "false" },
})

// ── Token display helper ──────────────────────────────────────────────────────

const TAILWIND_COLORS: Record<string, string> = {
  "blue-600": "#2563eb", "blue-700": "#1d4ed8", "blue-100": "#dbeafe",
  "violet-600": "#7c3aed", "violet-700": "#6d28d9",
  "pink-600": "#db2777",
  "emerald-500": "#10b981", "amber-500": "#f59e0b",
  "red-500": "#ef4444", "sky-500": "#0ea5e9",
  "white": "#ffffff", "zinc-950": "#09090b",
  "zinc-900": "#18181b", "zinc-800": "#27272a",
  "zinc-700": "#3f3f46", "zinc-500": "#71717a",
  "slate-900": "#0f172a",
}

function getColorHex(tailwindColor: string): string {
  return TAILWIND_COLORS[tailwindColor] ?? "#666"
}

// ── Component ──────────────────────────────────────────────────────────────────

const THEME_DEMO_CODE = `// Load preset
loadDefaultTheme()  // semantic tokens
loadDarkTheme()     // fintech/Web3 preset

// Custom tokens
setTheme({
  colors: { brand: "blue-600", surface: "zinc-900" },
  radius: { card: "2xl", button: "lg" },
})

// Use in components
<Box bg="brand" rounded="card" p={6} />
// → bg-blue-600 rounded-2xl p-6`

export function ThemeDemo() {
  const [preset, setPreset] = useState<ThemePreset>("default")

  function switchPreset(p: ThemePreset) {
    setPreset(p)
    presets[p]()
  }

  const theme = getTheme()
  const colors  = theme.colors  ?? {}
  const radiusT = theme.radius  ?? {}
  const spacing = theme.spacing ?? {}

  return (
    <DemoSection
      title="Theme & Token System"
      subtitle="Semantic token aliases yang resolve ke Tailwind classes. Switch preset untuk lihat hasilnya."
      code={THEME_DEMO_CODE}
    >
      {/* Preset switcher */}
      <div className="w-full">
        <div className="flex gap-2 mb-6">
          {(["default", "dark", "custom"] as ThemePreset[]).map(p => (
            <PresetButton
              key={p}
              active={preset === p ? "true" : "false"}
              onClick={() => switchPreset(p)}
            >
              {p}
            </PresetButton>
          ))}
        </div>

        {/* Color tokens */}
        <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3 font-medium">Colors</p>
        <Grid className="mb-6">
          {Object.entries(colors).slice(0, 12).map(([name, value]) => (
            <TokenCard key={name} type="color">
              <ColorSwatch style={{ background: getColorHex(value as string) }} />
              <TokenName>{name}</TokenName>
              <TokenValue>{value as string}</TokenValue>
            </TokenCard>
          ))}
        </Grid>

        {/* Radius tokens */}
        <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3 font-medium">Radius</p>
        <div className="flex flex-wrap gap-3 mb-6">
          {Object.entries(radiusT).map(([name, value]) => (
            <TokenCard key={name} type="radius" className="min-w-[100px]">
              <TokenName>{name}</TokenName>
              <TokenValue>{value as string}</TokenValue>
            </TokenCard>
          ))}
        </div>

        {/* Spacing tokens */}
        <p className="text-xs text-zinc-500 uppercase tracking-widest mb-3 font-medium">Spacing</p>
        <div className="flex flex-wrap gap-3">
          {Object.entries(spacing).map(([name, value]) => (
            <TokenCard key={name} type="spacing" className="min-w-[80px]">
              <TokenName>{name}</TokenName>
              <TokenValue>{value as string}</TokenValue>
            </TokenCard>
          ))}
        </div>
      </div>
    </DemoSection>
  )
}
