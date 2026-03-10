/**
 * PluginDemo.tsx — Demonstrasi plugin system
 *
 * Menunjukkan cara membuat dan menggunakan custom plugins:
 * - glass morphism plugin
 * - gradient-text plugin
 * - glow plugin
 * - built-in animation plugin
 */
"use client"

import React from "react"
import { tw, registerPlugin, loadBuiltinPlugins } from "tailwind-styled-v4"
import { DemoSection } from "./DemoSection"

// ── Register plugins ──────────────────────────────────────────────────────────

// Load all built-in plugins (animation, grid, backdrop, gradient, scroll, print)
loadBuiltinPlugins()

// Custom: glass morphism
registerPlugin({
  name: "glass",
  props: {
    glass:   (v: any) => v === true
      ? "bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
      : typeof v === "string"
        ? `bg-${v}/5 backdrop-blur-xl border border-${v}/10`
        : "",
    frosted: (v: any) => v === true
      ? "bg-white/10 backdrop-blur-md saturate-150 border border-white/20"
      : "",
  },
})

// Custom: glow effects
registerPlugin({
  name: "glow",
  props: {
    glow: (v: any) => {
      const glows: Record<string, string> = {
        blue:   "shadow-lg shadow-blue-500/30",
        green:  "shadow-lg shadow-green-500/30",
        red:    "shadow-lg shadow-red-500/30",
        purple: "shadow-lg shadow-purple-500/30",
        white:  "shadow-lg shadow-white/20",
      }
      return glows[v] ?? `shadow-lg shadow-${v}/30`
    },
  },
})

// Custom: gradient text
registerPlugin({
  name: "gradient-text",
  props: {
    gradientText: (v: any) => typeof v === "string"
      ? `bg-gradient-to-r ${v} bg-clip-text text-transparent`
      : "bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent",
  },
})

// ── Demo components ────────────────────────────────────────────────────────────

const DemoGrid = tw.div`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full`

const GlassCard = tw.div`
  relative overflow-hidden
  rounded-2xl p-6
  flex flex-col gap-3
`

const PluginLabel = tw.span`
  text-xs font-mono text-zinc-500 uppercase tracking-widest
`

const PluginTitle = tw.h3`text-base font-semibold text-zinc-100`
const PluginDesc  = tw.p`text-xs text-zinc-400 leading-relaxed`

const GradTitle = tw.h2`
  text-3xl font-bold tracking-tight
`

// ── Plugin Demo code examples ─────────────────────────────────────────────────

const PLUGIN_CODE = `// Register custom plugin
registerPlugin({
  name: "glass",
  props: {
    glass: v => v === true
      ? "bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl"
      : "",
    frosted: v => v === true
      ? "bg-white/10 backdrop-blur-md saturate-150"
      : "",
  }
})

registerPlugin({
  name: "glow",
  props: {
    glow: v => \`shadow-lg shadow-\${v}/30\`,
  }
})

// Usage
<Box glass>Glass effect</Box>
<Box frosted glow="blue">Frosted + glow</Box>

// Built-in plugins (via loadBuiltinPlugins())
<Box animate="spin" />
<Box backdrop="blur" />
<Box scrollSmooth />`

export function PluginDemo() {
  return (
    <DemoSection
      title="Plugin System"
      subtitle="Extensible via registerPlugin(). Tambah prop resolver custom untuk efek apapun."
      code={PLUGIN_CODE}
    >
      <DemoGrid>
        {/* Glass morphism */}
        <GlassCard
          // @ts-expect-error — plugin props tidak ada di tw types
          glass
          style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))" }}
        >
          <PluginLabel>glass plugin</PluginLabel>
          <PluginTitle>Glass Morphism</PluginTitle>
          <PluginDesc>
            bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl
          </PluginDesc>
        </GlassCard>

        {/* Frosted */}
        <GlassCard
          // @ts-expect-error
          frosted
          style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.1), rgba(59,130,246,0.1))" }}
        >
          <PluginLabel>glass plugin</PluginLabel>
          <PluginTitle>Frosted Glass</PluginTitle>
          <PluginDesc>
            bg-white/10 backdrop-blur-md saturate-150 border border-white/20
          </PluginDesc>
        </GlassCard>

        {/* Glow */}
        <div
          className="rounded-2xl p-6 bg-zinc-900 border border-zinc-800 flex flex-col gap-3"
          // @ts-expect-error
          glow="blue"
          style={{ boxShadow: "0 10px 40px rgba(59,130,246,0.3)" }}
        >
          <PluginLabel>glow plugin</PluginLabel>
          <PluginTitle>Glow Effect</PluginTitle>
          <PluginDesc>
            shadow-lg shadow-blue-500/30 — via custom plugin
          </PluginDesc>
        </div>

        {/* Gradient text */}
        <div className="rounded-2xl p-6 bg-zinc-900 border border-zinc-800 flex flex-col gap-3">
          <PluginLabel>gradient-text plugin</PluginLabel>
          <GradTitle className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            Gradient Text
          </GradTitle>
          <PluginDesc>
            gradientText="from-blue-400 to-violet-400"
          </PluginDesc>
        </div>

        {/* Built-in: animation */}
        <div className="rounded-2xl p-6 bg-zinc-900 border border-zinc-800 flex flex-col gap-3">
          <PluginLabel>built-in: animation</PluginLabel>
          <PluginTitle className="flex items-center gap-3">
            <span className="inline-block w-4 h-4 bg-blue-500 rounded-full animate-pulse" />
            Animate Props
          </PluginTitle>
          <PluginDesc>
            {'<Box animate="pulse" />'} → animate-pulse
          </PluginDesc>
        </div>

        {/* Plugin count */}
        <div className="rounded-2xl p-6 bg-zinc-900 border border-zinc-800 flex flex-col gap-3">
          <PluginLabel>ecosystem</PluginLabel>
          <PluginTitle>6 Built-in Plugins</PluginTitle>
          <PluginDesc>
            animation · grid · backdrop · gradient · scroll · print
          </PluginDesc>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {["animation", "grid", "backdrop", "gradient", "scroll", "print"].map(p => (
              <span key={p} className="px-2 py-0.5 bg-zinc-800 rounded text-xs text-zinc-400 font-mono">
                {p}
              </span>
            ))}
          </div>
        </div>
      </DemoGrid>
    </DemoSection>
  )
}
