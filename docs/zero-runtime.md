# Zero-Runtime Compile

tailwind-styled-v4 mendukung zero-runtime mode yang mengkompilasi semua `tw.tag\`...\`` menjadi static `className` string saat build time — tanpa overhead JavaScript di browser.

## Cara Kerja

**Source code kamu:**
```tsx
const Box  = tw.div`p-4 bg-zinc-900 rounded-xl`
const Hero = tw.section`max-w-7xl mx-auto px-4 py-16`
```

**Output setelah kompilasi (zero-runtime):**
```tsx
import styled from "styled-components"
const Box  = styled.div.attrs(() => ({ className: "p-4 bg-zinc-900 rounded-xl" }))``
const Hero = styled.section.attrs(() => ({ className: "max-w-7xl mx-auto px-4 py-16" }))``
```

**Efeknya:**
- `className` adalah string literal statis — tidak ada fungsi yang dijalankan saat render
- `resolveProps()`, `resolveVariants()`, dll. tidak di-bundle ke output
- Bundle size runtime: **0kb** untuk class resolution

## Dynamic Templates — Tetap Aman

Jika template literal kamu mengandung interpolasi (`${}`), transformer otomatis **skip** dan biarkan runtime mode:

```tsx
// STATIC → dikompilasi ke static attrs()
const Box = tw.div`p-4 bg-zinc-900`

// DYNAMIC → tetap runtime (tidak dikompilasi)
const Box = tw.div`p-4 ${isActive && "bg-blue-500"}`
```

## Object Config + Variants

Untuk object config dengan variants, base class dikompilasi static. Variant resolution tetap runtime karena bergantung pada runtime props:

```tsx
// Source
const Button = tw.button({
  base: "px-4 py-2 rounded-lg",   // ← ini dikompilasi static
  variants: { variant: { ... } },  // ← ini tetap runtime
})

// Output
const Button = styled.button.attrs((p) => ({
  className: ["px-4 py-2 rounded-lg", p.className].filter(Boolean).join(" ")
}))``
```

## `.extend()` — Juga Dikompilasi

```tsx
// Source
const HeroCard = Card.extend`shadow-2xl ring-1`

// Output
const HeroCard = styled(Card).attrs((p) => ({
  className: [p.className, "shadow-2xl ring-1"].filter(Boolean).join(" ")
}))``
```

## DevTools Integration

Di development mode, tambahkan `addDataAttr: true` untuk melihat origin setiap komponen di browser DevTools:

```html
<!-- Browser output dengan addDataAttr: true -->
<div data-tw="tw-3f2a1" class="p-4 bg-zinc-900 rounded-xl">...</div>
```

Hash `tw-3f2a1` adalah deterministik berdasarkan tag + classes — stabil antar build.

## Safelist Generation

Zero-runtime mode juga men-generate `tailwind.safelist.json` otomatis pada production build, sehingga semua class dinamis tidak di-purge oleh Tailwind JIT:

```json
{
  "safelist": ["p-4", "bg-zinc-900", "rounded-xl", "..."],
  "count": 847,
  "generatedAt": "2024-01-01T00:00:00.000Z"
}
```
