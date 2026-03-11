# Getting Started

## Installation

```bash
npm install tailwind-styled-v4

# Peer dependencies (wajib)
npm install styled-components tailwind-merge

# Optional
npm install clsx
```

## Setup

### 1. Next.js App Router

**next.config.ts** — Enable zero-runtime compile:

```ts
import { withTailwindStyled } from "tailwind-styled-v4/compiler"

const nextConfig = { compiler: { styledComponents: true } }
export default withTailwindStyled({ mode: "zero-runtime" })(nextConfig)
```

**app/layout.tsx** — Setup theme + SSR registry:

```tsx
import { loadDefaultTheme, loadBuiltinPlugins } from "tailwind-styled-v4"
import StyledComponentsRegistry from "@/lib/registry"

loadDefaultTheme()
loadBuiltinPlugins()

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  )
}
```

**lib/registry.tsx** — Styled-components SSR:

```tsx
"use client"
import { useState } from "react"
import { useServerInsertedHTML } from "next/navigation"
import { ServerStyleSheet, StyleSheetManager } from "styled-components"

export default function StyledComponentsRegistry({ children }) {
  const [styleSheet] = useState(() => new ServerStyleSheet())

  useServerInsertedHTML(() => {
    const styles = styleSheet.getStyleElement()
    styleSheet.instance.clearTag()
    return <>{styles}</>
  })

  if (typeof window !== "undefined") return <>{children}</>

  return (
    <StyleSheetManager sheet={styleSheet.instance}>
      {children}
    </StyleSheetManager>
  )
}
```

### 2. Vite

```ts
// vite.config.ts
import { tailwindStyledPlugin } from "tailwind-styled-v4/compiler"

export default defineConfig({
  plugins: [react(), tailwindStyledPlugin({ mode: "zero-runtime" })],
})
```

```tsx
// src/main.tsx
import { loadDefaultTheme } from "tailwind-styled-v4"
loadDefaultTheme()
```

### 3. Tailwind Config

Referensikan safelist yang di-generate agar class dinamis tidak di-purge:

```ts
// tailwind.config.ts
import safelist from "./tailwind.safelist.json"

export default {
  content: ["./src/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  safelist: safelist.safelist,
}
```

Generate safelist:
```bash
npm run build:safelist
```

### 4. VSCode IntelliSense

Tambah ke `.vscode/settings.json`:

```json
{
  "tailwindCSS.experimental.classRegex": [
    ["tw\\.\\w+`([^`]*)`", "([^`]*)"],
    ["tw\\.\\w+\\(([^)]*)\\)", "\"([^\"]*)\""],
    ["cv\\(([^)]*)\\)", "\"([^\"]*)\""]
  ]
}
```

Install extension: **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)

---

## First Component

```tsx
// components/Button.tsx
import { tw } from "tailwind-styled-v4"

const Button = tw.button({
  base: "inline-flex items-center justify-center rounded-lg font-medium transition",
  variants: {
    variant: {
      primary: "bg-blue-600 text-white hover:bg-blue-700",
      ghost:   "border border-zinc-700 text-zinc-300 hover:bg-zinc-800",
    },
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
})

// Usage
export default function Page() {
  return (
    <div>
      <Button>Default</Button>
      <Button variant="ghost" size="sm">Ghost SM</Button>
      <Button variant="primary" size="lg">Primary LG</Button>

      {/* Responsive props */}
      <Button p={{ sm: 3, md: 4, lg: 6 }}>Responsive</Button>
    </div>
  )
}
```

---

## Migrate from twin.macro

| twin.macro | tailwind-styled-v4 |
|------------|-------------------|
| `tw.div\`p-4\`` | `tw.div\`p-4\`` |
| `tw(div)\`p-4\`` | `tw.div\`p-4\`` |
| Babel macro | Webpack/Vite/SWC plugin |
| No variant system | Built-in CVA-style variants |
| No responsive props | `p={{ sm:2, md:4, lg:8 }}` |
| No plugin system | `registerPlugin()` |
| No theme tokens | `setTheme()` / `loadDefaultTheme()` |

---

## Migrate from CVA

```tsx
// Before (cva)
import { cva } from "class-variance-authority"
const button = cva("base-classes", {
  variants: { variant: { primary: "..." } }
})

// After (cv dari tailwind-styled-v4)
import { cv } from "tailwind-styled-v4"
const button = cv({
  base: "base-classes",
  variants: { variant: { primary: "..." } }
})
```

API hampir identik. `cv()` adalah drop-in replacement untuk `cva()`.
