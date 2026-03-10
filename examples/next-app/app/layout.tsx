/**
 * Root Layout — Next.js App Router
 *
 * Setup order:
 * 1. loadDefaultTheme() — semantic tokens
 * 2. loadBuiltinPlugins() — optional built-in plugins
 * 3. StyledComponentsRegistry — SSR support (WAJIB untuk App Router)
 */
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

import { loadDefaultTheme, loadBuiltinPlugins } from "tailwind-styled-v4"
import StyledComponentsRegistry from "@/lib/registry"

// ── Load theme + plugins (server-side, sekali) ────────────────────────────────
loadDefaultTheme()
loadBuiltinPlugins()

// ── Fonts ─────────────────────────────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

// ── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default:  "tailwind-styled-v4 Demo",
    template: "%s | tailwind-styled-v4",
  },
  description: "PRO Engine: styled-components + Tailwind CSS v4 · zero-runtime compile · variant system · responsive props · plugin ecosystem",
  keywords: ["tailwind", "styled-components", "css-in-js", "variants", "next.js", "react"],
  authors: [{ name: "tailwind-styled-v4" }],
  openGraph: {
    type:  "website",
    title: "tailwind-styled-v4",
    description: "PRO Engine for Tailwind CSS + styled-components",
  },
}

export const viewport: Viewport = {
  themeColor: "#09090b",  // zinc-950
  colorScheme: "dark",
}

// ── Layout ────────────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning className="dark">
      <body
        className={`
          ${inter.variable} ${jetbrainsMono.variable}
          font-sans bg-zinc-950 text-zinc-50
          antialiased min-h-screen
        `}
      >
        {/* styled-components SSR registry — WAJIB untuk App Router */}
        <StyledComponentsRegistry>
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
