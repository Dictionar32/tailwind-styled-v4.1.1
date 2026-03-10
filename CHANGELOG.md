# Changelog

All notable changes to `tailwind-styled-v4` will be documented here.

## [1.0.0] — Initial Release

### Added

#### Core Engine
- `tw` proxy — template literal & object config syntax
- `tw.tag\`classes\`` — template literal API
- `tw.tag({ base, variants, compoundVariants, defaultVariants })` — object config API
- `tw(Component)\`classes\`` — wrap any existing component
- `Component.extend\`extra-classes\`` — chain extra classes
- `Component.withVariants(config)` — merge new variants

#### Runtime Engines
- **propEngine** — 80+ props (padding, margin, sizing, colors, flex, grid, layout, effects, animation, interaction)
- **responsiveEngine** — `{ base, sm, md, lg, xl, 2xl }` responsive objects
- **variantEngine** — CVA-style variants with `defaultVariants` support
- **compoundVariant** — multi-condition compound variants
- **classResolver** — central resolver combining all engines via `tailwind-merge`

#### Standalone APIs
- `cv()` — standalone class variants function (shadcn/ui & Radix compatible)
- `withTw(Component, base?)` — HOC untuk wrap third-party components
- `cls\`...\`` — tagged template for static class strings
- `cx(...inputs)` — lightweight class joiner (~100b, zero-dep)
- `cxm(...inputs)` — cx + tailwind-merge deduplication

#### Plugin System
- `registerPlugin({ name, props })` — custom prop resolver plugins
- `loadBuiltinPlugins()` — 6 built-in plugins: animation, grid, backdrop, gradient, scroll, print
- `listPlugins()` / `getPlugin(name)` — plugin introspection

#### Theme System
- `setTheme(tokens)` — deep-merge semantic tokens
- `replaceTheme(tokens)` — replace entire theme
- `getTheme()` / `getThemeNamespace(key)` — read current theme
- `onThemeChange(listener)` — subscription API
- `loadDefaultTheme()` — semantic token preset (primary, surface, muted, etc.)
- `loadDarkTheme()` — fintech/crypto/Web3 dark preset

#### Zero-Runtime Compiler
- `withTailwindStyled(opts)(nextConfig)` — Next.js HOC wrapper
- `tailwindStyledPlugin(opts)` — Vite plugin
- Webpack loader (`tailwind-styled-v4/webpack-loader`)
- Static transform: `tw.div\`p-4\`` → `styled.div.attrs(()=>({className:"p-4"}))\`\``
- Dynamic guard: skips interpolated templates (`${}`) safely
- `data-tw="tw-xxxxx"` attribute injection for DevTools (dev mode)

#### Build Tools
- `generateTailwindTypes.ts` — generates **58.055** Tailwind class type unions
- `generateSafelist.ts` — scans src/ and outputs `tailwind.safelist.json`
- `extractAllClasses(source)` — extract classes from any source string

#### IntelliSense
- **58.055 class definitions** in `tailwind.generated.ts`
- Coverage: all colors (21 palettes × 11 shades), spacing, sizing, flexbox, grid, effects, transitions, animations, responsive prefixes (sm/md/lg/xl/2xl), state prefixes (hover/focus/active/disabled/dark/group-hover/peer-hover/focus-visible/focus-within)

#### Developer Experience
- `shouldForwardProp` — tw props tidak bocor ke DOM attributes
- `blockProp(name)` / `allowProp(name)` — fine-grained forwarding control
- `hashClass(input)` → `"tw-xxxxx"` — stable component hash
- `componentName(tag, classes)` — display name generator for React DevTools
- Source maps enabled in all builds

#### Stack Compatibility
- Next.js 15/16 (App Router + Pages Router)
- React 18/19
- Tailwind CSS v3/v4
- styled-components v5/v6
- TypeScript 4.9/5.x
- shadcn/ui, Radix UI, Headless UI
- Vite 4/5, Webpack 4/5
