/**
 * tailwind-styled-v4 — SWC Plugin / Next.js Transform
 *
 * Integrates with Next.js compiler (SWC-based) via next.config.ts.
 *
 * Usage in next.config.ts:
 * ─────────────────────────────────────────────────────────────
 * import { withTailwindStyled } from "tailwind-styled-v4/compiler"
 *
 * const nextConfig = withTailwindStyled({
 *   mode: "zero-runtime",      // or "runtime" for dev
 *   addDataAttr: true,          // adds data-tw="hash" for devtools
 *   generateHash: true,
 * })({
 *   // ...your Next.js config
 * })
 *
 * export default nextConfig
 * ─────────────────────────────────────────────────────────────
 *
 * What it does at build time:
 *   BEFORE: const Box = tw.div`p-4 bg-zinc-900 rounded-xl`
 *   AFTER:  const Box = styled.div.attrs(()=>({className:"p-4 bg-zinc-900 rounded-xl"}))`
 *
 * Result: zero JS runtime cost — className is a static string,
 * not computed on every render.
 */

import { transformTw, shouldProcess, TransformOptions } from "./transformTw"
import { extractTwClasses } from "./transformTw"
import fs from "fs"
import path from "path"

export interface SwcPluginOptions extends TransformOptions {
  /**
   * Directories to scan for class extraction (safelist generation).
   * Defaults to ["src", "app", "pages", "components"]
   */
  scanDirs?: string[]

  /**
   * Output path for generated safelist JSON.
   * Defaults to "tailwind.safelist.json"
   */
  safelistOutput?: string

  /**
   * Whether to generate the safelist file on each build.
   * Defaults to true
   */
  generateSafelist?: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Next.js higher-order config wrapper
// ─────────────────────────────────────────────────────────────────────────────

export function withTailwindStyled(pluginOpts: SwcPluginOptions = {}) {
  const {
    mode           = process.env.NODE_ENV === "production" ? "zero-runtime" : "runtime",
    addDataAttr    = process.env.NODE_ENV !== "production",
    generateHash   = true,
    generateSafelist = true,
    safelistOutput = "tailwind.safelist.json",
    scanDirs       = ["src", "app", "pages", "components"],
    ...transformOpts
  } = pluginOpts

  return function (nextConfig: Record<string, any> = {}) {
    return {
      ...nextConfig,

      webpack(webpackConfig: any, context: any) {
        // Add our transform loader
        webpackConfig.module.rules.push({
          test: /\.(tsx|ts|jsx|js)$/,
          exclude: /node_modules/,
          use: [
            {
              loader: require.resolve("./webpackLoader"),
              options: { mode, addDataAttr, generateHash, ...transformOpts },
            },
          ],
        })

        // Run safelist generation on first build
        if (generateSafelist && !context.dev) {
          runSafelistGeneration({
            scanDirs,
            outputPath: safelistOutput,
            cwd: context.dir ?? process.cwd(),
          })
        }

        // Call user's webpack config if provided
        if (typeof nextConfig.webpack === "function") {
          return nextConfig.webpack(webpackConfig, context)
        }

        return webpackConfig
      },
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Standalone file transform (used by webpack loader + CLI)
// ─────────────────────────────────────────────────────────────────────────────

export function swcTransformFile(
  source: string,
  filepath: string,
  opts: TransformOptions = {}
): string {
  if (!shouldProcess(filepath)) return source

  const result = transformTw(source, { ...opts, filepath })
  return result.code
}

// ─────────────────────────────────────────────────────────────────────────────
// Safelist generation
// ─────────────────────────────────────────────────────────────────────────────

interface SafelistOptions {
  scanDirs: string[]
  outputPath: string
  cwd: string
}

function scanDirectory(dir: string): string[] {
  if (!fs.existsSync(dir)) return []

  const results: string[] = []
  const entries = fs.readdirSync(dir, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!["node_modules", ".next", ".git", "dist"].includes(entry.name)) {
        results.push(...scanDirectory(fullPath))
      }
    } else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      results.push(fullPath)
    }
  }

  return results
}

export function runSafelistGeneration(opts: SafelistOptions): void {
  const { scanDirs, outputPath, cwd } = opts

  const allClasses = new Set<string>()

  for (const dir of scanDirs) {
    const absDir = path.resolve(cwd, dir)
    const files  = scanDirectory(absDir)

    for (const file of files) {
      try {
        const source  = fs.readFileSync(file, "utf-8")
        const classes = extractTwClasses(source)
        classes.forEach(c => allClasses.add(c))
      } catch {
        // Skip unreadable files
      }
    }
  }

  const sorted   = Array.from(allClasses).sort()
  const absOutput = path.resolve(cwd, outputPath)

  fs.writeFileSync(
    absOutput,
    JSON.stringify({ safelist: sorted, count: sorted.length, generatedAt: new Date().toISOString() }, null, 2)
  )

  console.log(`[tailwind-styled-v4] ✓ Safelist: ${sorted.length} classes → ${absOutput}`)
}

// ─────────────────────────────────────────────────────────────────────────────
// Direct transform function (backward compat + testing)
// ─────────────────────────────────────────────────────────────────────────────

export function swcPlugin(source: string, opts: TransformOptions = {}): string {
  const result = transformTw(source, opts)
  return result.code
}
