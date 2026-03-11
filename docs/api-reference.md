# tailwind-styled-v4 — API Reference

## Core

### `tw`

Proxy utama. Mendukung 3 syntax:

#### Template Literal
```tsx
const Box = tw.div`p-4 bg-zinc-900 rounded-xl`
```

#### Object Config (full variant system)
```tsx
const Button = tw.button({
  base: "px-4 py-2 rounded-lg font-medium transition",
  variants: {
    variant: { primary: "bg-blue-600 text-white", ghost: "border" },
    size:    { sm: "h-8 text-sm", lg: "h-12 text-base" },
  },
  compoundVariants: [
    { variant: "primary", size: "lg", class: "shadow-lg" },
  ],
  defaultVariants: { variant: "primary", size: "md" },
})
```

#### Wrap Component
```tsx
const TwLink = tw(Link)`text-zinc-400 hover:text-zinc-100 transition-colors`
```

---

### `tw.tag.extend()`

Chain extra classes ke komponen yang sudah ada:
```tsx
const HeroCard = Card.extend`shadow-2xl ring-1 ring-zinc-700`
```

---

### `cv(config)`

Standalone class variants. Compatible dengan shadcn/ui pattern.

```tsx
import { cv } from "tailwind-styled-v4"

const badgeCv = cv({
  base: "inline-flex items-center rounded-full text-xs font-medium",
  variants: {
    color: {
      blue:  "bg-blue-900/30 text-blue-300",
      green: "bg-green-900/30 text-green-300",
    },
  },
  defaultVariants: { color: "blue" },
})

// Returns className string
const className = badgeCv({ color: "green" })
// → "inline-flex items-center rounded-full text-xs font-medium bg-green-900/30 text-green-300"
```

---

### `withTw(Component, base?)`

Wrap komponen apapun dengan dukungan tw props.

```tsx
import { Button } from "@/components/ui/button"   // shadcn
import { withTw } from "tailwind-styled-v4"

const TwButton = withTw(Button, "px-4 py-2")

// Sekarang Button menerima semua tw props
<TwButton p={4} rounded="xl" variant="primary" size="lg" />
```

---

### `cls\`...\``

Tagged template untuk static class string.

```tsx
import { cls } from "tailwind-styled-v4"

const headingClass = cls`
  text-3xl font-bold tracking-tight
  text-zinc-50
`
// → "text-3xl font-bold tracking-tight text-zinc-50"
```

---

## Runtime Engines

### `resolveProps(input)`

Resolve object props ke Tailwind classes.

```tsx
resolveProps({ p: 4, bg: "zinc-900", rounded: "xl" })
// → "p-4 bg-zinc-900 rounded-xl"
```

### `resolveResponsive(key, value)`

Resolve responsive object ke Tailwind classes.

```tsx
resolveResponsive("p", { base: 2, sm: 4, md: 6, lg: 8 })
// → "p-2 sm:p-4 md:p-6 lg:p-8"
```

### `resolveVariants(variants, props, defaultVariants?)`

```tsx
const variants = {
  variant: { primary: "bg-blue-600", ghost: "border" },
  size:    { sm: "h-8", lg: "h-12" },
}
resolveVariants(variants, { variant: "primary" }, { size: "md" })
// → "bg-blue-600"  (size: "md" tidak ada di map, skip)
```

### `resolveCompound(compounds, props)`

```tsx
const compounds = [
  { variant: "primary", size: "lg", class: "shadow-lg" },
]
resolveCompound(compounds, { variant: "primary", size: "lg" })
// → "shadow-lg"
```

### `resolveClasses(config)`

Central resolver yang menggabungkan semua engines.

```tsx
resolveClasses({
  base: "px-4 py-2",
  variants: { variant: { primary: "bg-blue-600" } },
  compoundVariants: [{ variant: "primary", size: "lg", class: "shadow-lg" }],
  defaultVariants: { variant: "primary", size: "md" },
  props: { size: "lg" },
})
```

---

## Available Props

### Spacing
| Prop | Output | Responsive |
|------|--------|------------|
| `p={4}` | `p-4` | ✅ |
| `px={4}` | `px-4` | ✅ |
| `py={4}` | `py-4` | ✅ |
| `pt/pb/pl/pr` | `pt-*/pb-*/pl-*/pr-*` | ✅ |
| `m={4}` | `m-4` | ✅ |
| `mx/my/mt/mb/ml/mr` | same pattern | ✅ |
| `gap={4}` | `gap-4` | ✅ |
| `gapX/gapY` | `gap-x-*/gap-y-*` | ✅ |

### Colors
| Prop | Output |
|------|--------|
| `bg="zinc-900"` | `bg-zinc-900` |
| `text="zinc-50"` | `text-zinc-50` |
| `border="zinc-700"` | `border-zinc-700` |
| `ring="blue-500"` | `ring-blue-500` |
| `fill="blue-500"` | `fill-blue-500` |

### Sizing
| Prop | Output | Responsive |
|------|--------|------------|
| `w="full"` | `w-full` | ✅ |
| `h={10}` | `h-10` | ✅ |
| `size={8}` | `size-8` | ✅ |
| `minW="0"` | `min-w-0` | ✅ |
| `maxW="xl"` | `max-w-xl` | ✅ |

### Flexbox
| Prop | Output |
|------|--------|
| `flex={true}` | `flex` |
| `flexDir="col"` | `flex-col` |
| `items="center"` | `items-center` |
| `justify="between"` | `justify-between` |
| `wrap="wrap"` | `flex-wrap` |
| `grow={true}` | `grow` |
| `shrink={false}` | `shrink-0` |
| `self="start"` | `self-start` |

### Grid
| Prop | Output | Responsive |
|------|--------|------------|
| `cols={3}` | `grid-cols-3` | ✅ |
| `rows={2}` | `grid-rows-2` | ✅ |
| `colSpan={2}` | `col-span-2` | ✅ |
| `rowSpan={2}` | `row-span-2` | ✅ |

### Typography
| Prop | Output |
|------|--------|
| `fontSize="xl"` | `text-xl` |
| `font="bold"` | `font-bold` |
| `leading="relaxed"` | `leading-relaxed` |
| `tracking="tight"` | `tracking-tight` |
| `align="center"` | `text-center` |
| `truncate={true}` | `truncate` |
| `lineClamp={3}` | `line-clamp-3` |

### Layout
| Prop | Output |
|------|--------|
| `display="grid"` | `grid` |
| `pos="relative"` | `relative` |
| `overflow="hidden"` | `overflow-hidden` |
| `z={10}` | `z-10` |
| `inset={0}` | `inset-0` |
| `top/right/bottom/left` | `top-*/...` |

### Border & Effects
| Prop | Output |
|------|--------|
| `rounded="xl"` | `rounded-xl` |
| `shadow="lg"` | `shadow-lg` |
| `opacity={50}` | `opacity-50` |
| `blur="md"` | `blur-md` |
| `backdrop="blur"` | `backdrop-blur` |

### Motion
| Prop | Output |
|------|--------|
| `transition={true}` | `transition` |
| `duration={200}` | `duration-200` |
| `ease="in-out"` | `ease-in-out` |
| `animate="spin"` | `animate-spin` (via plugin) |

---

## Plugin System

### `registerPlugin(plugin)`

```tsx
registerPlugin({
  name: "glass",
  props: {
    glass:   (v) => v === true ? "bg-white/10 backdrop-blur-xl border border-white/10" : "",
    frosted: (v) => v === true ? "bg-white/5 backdrop-blur-md" : "",
  }
})
```

### `loadBuiltinPlugins()`

Loads 6 built-in plugins: `animation`, `grid`, `backdrop`, `gradient`, `scroll`, `print`.

### `listPlugins()`

```tsx
listPlugins()
// → ["animation", "grid", "backdrop", "gradient", "scroll", "print", "glass"]
```

---

## Theme System

### `setTheme(tokens)`

Deep-merge tokens ke theme global.

```tsx
setTheme({
  colors: { brand: "blue-600", surface: "zinc-900" },
  radius: { card: "2xl", button: "lg" },
  spacing: { section: "16", page: "24" },
})
```

### `loadDefaultTheme()`

Preset semantic tokens lengkap. Panggil di entry point.

### `loadDarkTheme()`

Preset untuk fintech/crypto/Web3 dark UI.

### `onThemeChange(listener)`

```tsx
const unsub = onThemeChange(theme => console.log("theme changed:", theme))
unsub() // cleanup
```

---

## Zero-Runtime Compiler

### Next.js

```ts
// next.config.ts
import { withTailwindStyled } from "tailwind-styled-v4/compiler"

export default withTailwindStyled({
  mode: "zero-runtime",
  addDataAttr: true,
  generateSafelist: true,
})(nextConfig)
```

### Vite

```ts
// vite.config.ts
import { tailwindStyledPlugin } from "tailwind-styled-v4/compiler"

export default defineConfig({
  plugins: [react(), tailwindStyledPlugin({ mode: "zero-runtime" })],
})
```

### Transform Result

**Input:**
```tsx
const Box = tw.div`p-4 bg-zinc-900 rounded-xl`
```

**Output (zero-runtime):**
```tsx
const Box = styled.div.attrs(() => ({ className: "p-4 bg-zinc-900 rounded-xl" }))``
```

---

## Utilities

### `cx(...inputs)`
Lightweight class joiner (~100b, zero-dep):
```tsx
cx("p-4", isActive && "bg-blue-500", ["rounded", "border"])
// → "p-4 bg-blue-500 rounded border"
```

### `cxm(...inputs)`
cx + tailwind-merge deduplication:
```tsx
cxm("p-4", "p-6")  // → "p-6"  (tailwind-merge removes p-4)
```

### `normalizeClasses(cls)`
```tsx
normalizeClasses("  p-4   bg-zinc-900  p-4  ")
// → "bg-zinc-900 p-4"  (deduplicated + sorted)
```

### `hashClass(input)`
```tsx
hashClass("div:p-4 bg-zinc-900")
// → "tw-3f2a1"  (stable 8-char hash)
```
