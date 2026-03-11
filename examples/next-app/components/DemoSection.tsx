/**
 * DemoSection.tsx — Reusable demo section wrapper
 * Menampilkan judul + contoh kode + live preview side-by-side
 */
"use client"

import React, { useState } from "react"
import { tw }  from "tailwind-styled-v4"
import { cn }  from "@/lib/utils"

// ── Styled components untuk layout demo ───────────────────────────────────────

const Section = tw.section`w-full mb-12`

const SectionHeader = tw.div`mb-4`

const SectionTitle = tw.h2`
  text-xl font-semibold text-zinc-50 tracking-tight
`

const SectionSubtitle = tw.p`
  text-sm text-zinc-400 mt-1
`

const PreviewPanel = tw.div`
  rounded-xl border border-zinc-800 bg-zinc-900/50
  overflow-hidden
`

const PreviewTabs = tw.div`
  flex border-b border-zinc-800
`

const CodeBlock = tw.pre`
  p-4 overflow-x-auto text-sm
  text-zinc-300 bg-zinc-950
  font-mono leading-relaxed
`

// ── Tab button ─────────────────────────────────────────────────────────────

const TabButton = tw.button({
  base: "px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px",
  variants: {
    active: {
      true:  "text-zinc-50 border-blue-500",
      false: "text-zinc-500 border-transparent hover:text-zinc-300",
    },
  },
  defaultVariants: { active: "false" },
})

// ── Component ──────────────────────────────────────────────────────────────

interface DemoSectionProps {
  title: string
  subtitle?: string
  code: string
  children: React.ReactNode
  defaultTab?: "preview" | "code"
}

export function DemoSection({
  title,
  subtitle,
  code,
  children,
  defaultTab = "preview",
}: DemoSectionProps) {
  const [tab, setTab] = useState<"preview" | "code">(defaultTab)

  return (
    <Section>
      <SectionHeader>
        <SectionTitle>{title}</SectionTitle>
        {subtitle && <SectionSubtitle>{subtitle}</SectionSubtitle>}
      </SectionHeader>

      <PreviewPanel>
        <PreviewTabs>
          <TabButton
            active={tab === "preview" ? "true" : "false"}
            onClick={() => setTab("preview")}
          >
            Preview
          </TabButton>
          <TabButton
            active={tab === "code" ? "true" : "false"}
            onClick={() => setTab("code")}
          >
            Code
          </TabButton>
        </PreviewTabs>

        {tab === "preview" ? (
          <div className="p-6 flex items-start gap-4 flex-wrap">
            {children}
          </div>
        ) : (
          <CodeBlock>{code}</CodeBlock>
        )}
      </PreviewPanel>
    </Section>
  )
}
