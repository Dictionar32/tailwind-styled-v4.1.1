# tailwind-styled-v4

**PRO Engine** — styled-components + Tailwind CSS v4, zero-runtime compile option, variant system, responsive props, plugin ecosystem.

> Melampaui `twin.macro` dengan tetap kompatibel penuh terhadap Next.js 16 · React 19 · Tailwind CSS v4 · styled-components v6 · TypeScript 5 · shadcn/ui.

---

## Installation

```bash
npm install tailwind-styled-v4
# peerDependencies
npm install styled-components tailwind-merge clsx
```

---

## Quick Start

### Template Literal (sederhana)

```tsx
import { tw } from "tailwind-styled-v4"

const Card = tw.div`
  p-6
  bg-zinc-900
  rounded-2xl
  border border-zinc-800
`

// Responsive props inline
<Card p={{ base: 4, md: 6, lg: 8 }} />
// → p-4 md:p-6 lg:p-8
```

### Object Config (full power)

```tsx
const Button = tw.button({
  base: "inline-flex items-center justify-center rounded-lg font-medium transition",
  variants: {
    variant: {
      primary: "bg-blue-600 text-white hover:bg-blue-700",
      ghost:   "bg-transparent border border-zinc-700 hover:bg-zinc-800",
      danger:  "bg-red-600 text-white hover:bg-red-700",
    },
    size: {
      sm: "h-8  px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    },
  },
  compoundVariants: [
    { variant: "primary", size: "lg", class: "shadow-lg shadow-blue-600/30" },
  ],
  defaultVariants: { variant: "primary", size: "md" },
})

// Usage
<Button variant="primary" size="lg">Click me</Button>
<Button variant="ghost" size="sm">Cancel</Button>
```

### Extend existing component

```tsx
const HeroCard = Card.extend`shadow-2xl ring-1 ring-zinc-700/50`
```

### Wrap any component (shadcn/ui, Radix, dll)

```tsx
import { withTw, tw } from "tailwind-styled-v4"
import { Button } from "@/components/ui/button"   // shadcn
import Link from "next/link"

const TwButton = withTw(Button, "px-4 py-2")
const NavLink  = tw(Link)`text-zinc-400 hover:text-zinc-100 transition-colors`
```

### Standalone class variants (headless/shadcn compatible)

```tsx
import { cv } from "tailwind-styled-v4"

const badgeCv = cv({
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
  variants: {
    color: {
      blue:  "bg-blue-100 text-blue-800",
      green: "bg-green-100 text-green-800",
      red:   "bg-red-100 text-red-800",
    }
  },
  defaultVariants: { color: "blue" }
})

// Use anywhere
<span className={badgeCv({ color: "green" })}>Active</span>
```

---

## Responsive Props

Semua props mendukung responsive object:

```tsx
<Box
  p={{ base: 2, sm: 4, md: 6, lg: 8 }}
  cols={{ base: 1, sm: 2, lg: 3 }}
  gap={{ base: 3, md: 4 }}
  display="grid"
/>
// → p-2 sm:p-4 md:p-6 lg:p-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4
```

### Available Props

| Category | Props |
|----------|-------|
| **Padding** | `p` `px` `py` `pt` `pb` `pl` `pr` |
| **Margin** | `m` `mx` `my` `mt` `mb` `ml` `mr` |
| **Gap** | `gap` `gapX` `gapY` `spaceX` `spaceY` |
| **Sizing** | `w` `h` `size` `minW` `maxW` `minH` `maxH` |
| **Colors** | `bg` `text` `border` `ring` `fill` `stroke` |
| **Typography** | `font` `fontSize` `leading` `tracking` `align` `truncate` `lineClamp` |
| **Flexbox** | `flex` `flexDir` `items` `justify` `wrap` `grow` `shrink` `basis` `self` |
| **Grid** | `cols` `rows` `colSpan` `rowSpan` `colStart` `colEnd` |
| **Layout** | `display` `overflow` `pos` `z` `top` `right` `bottom` `left` `inset` |
| **Border** | `rounded` `roundedT` `roundedB` `borderStyle` `outline` |
| **Effects** | `opacity` `shadow` `blur` `brightness` `contrast` `grayscale` `backdrop` |
| **Motion** | `transition` `duration` `ease` `delay` `animate` |
| **Interaction** | `cursor` `select` `pointer` `touch` |

---

## Zero-Runtime (Next.js)

Di production build, semua `tw.tag\`...\`` dikompilasi menjadi static string — zero JS runtime overhead.

```ts
// next.config.ts
import { withTailwindStyled } from "tailwind-styled-v4/compiler"

export default withTailwindStyled({
  mode: "zero-runtime",    // "runtime" di dev, "zero-runtime" di production
  addDataAttr: true,        // data-tw="tw-3f2a1" untuk DevTools
  generateSafelist: true,   // auto-generate tailwind.safelist.json
})(/** nextConfig */ {})
```

**Before (source):**
```tsx
const Box = tw.div`p-4 bg-zinc-900 rounded-xl`
```

**After (compiled output):**
```tsx
const Box = styled.div.attrs(() => ({ className: "p-4 bg-zinc-900 rounded-xl" }))``
```

Runtime cost: **0 bytes** untuk class resolution.

---

## Zero-Runtime (Vite)

```ts
// vite.config.ts
import { tailwindStyledPlugin } from "tailwind-styled-v4/compiler"

export default defineConfig({
  plugins: [react(), tailwindStyledPlugin({ mode: "zero-runtime" })],
})
```

---

## Plugin System

```tsx
import { registerPlugin } from "tailwind-styled-v4"

// Custom plugin
registerPlugin({
  name: "glass",
  props: {
    glass:   v => v === true ? "bg-white/10 backdrop-blur-xl border border-white/10" : "",
    frosted: v => v === true ? "bg-white/5 backdrop-blur-md saturate-150" : "",
  }
})

// Usage
<Box glass />     // → bg-white/10 backdrop-blur-xl border border-white/10
<Box frosted />   // → bg-white/5 backdrop-blur-md saturate-150
```

### Built-in Plugins

```tsx
import { loadBuiltinPlugins } from "tailwind-styled-v4"
loadBuiltinPlugins()  // animation, grid, backdrop, gradient, scroll, print
```

---

## Theme System

```tsx
import { setTheme, loadDefaultTheme, loadDarkTheme } from "tailwind-styled-v4"

// Preset themes
loadDefaultTheme()  // semantic tokens: primary, surface, muted, dll
loadDarkTheme()     // fintech/crypto/Web3 dark preset

// Custom tokens
setTheme({
  colors: {
    brand:    "blue-600",
    "brand-hover": "blue-700",
    surface:  "zinc-900",
  },
  radius: {
    card:   "2xl",
    button: "lg",
  },
})

// Now works everywhere
<Box bg="brand" rounded="card" />
// → bg-blue-600 rounded-2xl
```

---

## Safelist Generation

```bash
npm run build:safelist
```

Menghasilkan `tailwind.safelist.json` yang bisa direferensikan di `tailwind.config.ts`:

```ts
// tailwind.config.ts
import safelist from "./tailwind.safelist.json"

export default {
  safelist: safelist.safelist,
  // ...
}
```

---

## IntelliSense (VSCode)

Library ini menyertakan **58.055 class definitions** di `src/types/tailwind.generated.ts` untuk autocomplete penuh di VSCode termasuk semua modifier:

```
bg-blue-500          ← base class
hover:bg-blue-500    ← hover state
md:bg-blue-500       ← responsive
dark:bg-blue-500     ← dark mode
dark:hover:bg-blue-500 ← combined
```

Tambahkan ke `.vscode/settings.json`:
```json
{
  "tailwindCSS.experimental.classRegex": [
    ["tw\\.\\w+`([^`]*)`", "([^`]*)"],
    ["tw\\.\\w+\\(([^)]*)\\)", "\"([^\"]*)\""],
    ["cv\\(([^)]*)\\)", "\"([^\"]*)\""]
  ]
}
```

---

## Scripts

```bash
npm run build           # build library
npm run build:types     # regenerate 58k class types
npm run build:safelist  # scan src/ dan generate safelist
npm run dev             # watch mode
npm run test            # run all tests
```

---

## Comparison

| Feature | tailwind-styled-v4 | twin.macro | CVA | Stitches |
|---------|--------------------|------------|-----|----------|
| Template literal | ✅ | ✅ | ❌ | ❌ |
| Object config + variants | ✅ | ❌ | ✅ | ✅ |
| Compound variants | ✅ | ❌ | ✅ | ✅ |
| Responsive props | ✅ | ❌ | ❌ | ❌ |
| Zero-runtime | ✅ | ✅ | ❌ | ✅ |
| Plugin system | ✅ | ❌ | ❌ | ❌ |
| styled-components compat | ✅ | ✅ | ❌ | ❌ |
| shadcn/ui compat | ✅ | ❌ | ✅ | ❌ |
| Theme/token system | ✅ | ❌ | ❌ | ✅ |
| IntelliSense 58k classes | ✅ | ✅ | ❌ | ❌ |
| Wrap any component | ✅ | ❌ | ❌ | ❌ |

---

## Stack Compatibility

- **Next.js** 15 / 16 (App Router + Pages Router)
- **React** 18 / 19 (Server Components compatible)
- **Tailwind CSS** v3 / v4
- **styled-components** v5 / v6
- **TypeScript** 4.9 / 5.x
- **shadcn/ui** (semua komponen)
- **Radix UI** (via `withTw()`)
- **Vite** 4 / 5
- **Webpack** 4 / 5

---

## License

MIT
