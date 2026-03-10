/**
 * tailwind-styled-v4 — Vite Plugin
 *
 * Usage in vite.config.ts:
 * ─────────────────────────────────────────────────────────────
 * import { tailwindStyledPlugin } from "tailwind-styled-v4/compiler"
 *
 * export default defineConfig({
 *   plugins: [
 *     react(),
 *     tailwindStyledPlugin({
 *       mode: "zero-runtime",
 *       addDataAttr: true,
 *     }),
 *   ],
 * })
 * ─────────────────────────────────────────────────────────────
 *
 * Compatible with: Vite 4+, Remix, SvelteKit (JS files only)
 */

import { transformTw, shouldProcess, TransformOptions } from "./transformTw"
import { runSafelistGeneration } from "./swcPlugin"
import path from "path"

export interface VitePluginOptions extends TransformOptions {
  /** Include patterns. Default: all .tsx/.ts/.jsx/.js */
  include?: RegExp
  /** Exclude patterns. Default: node_modules */
  exclude?: RegExp
  /** Directories to scan for safelist generation */
  scanDirs?: string[]
  /** Output path for safelist JSON */
  safelistOutput?: string
  /** Generate safelist on build end */
  generateSafelist?: boolean
}

export function tailwindStyledPlugin(opts: VitePluginOptions = {}): any {
  const {
    include          = /\.(tsx|ts|jsx|js)$/,
    exclude          = /node_modules/,
    scanDirs         = ["src"],
    safelistOutput   = "tailwind.safelist.json",
    generateSafelist = true,
    mode,
    ...transformOpts
  } = opts

  let root     = process.cwd()
  let isDev    = true
  let resolvedMode: TransformOptions["mode"]

  return {
    name: "tailwind-styled-v4",
    enforce: "pre" as const,

    configResolved(config: any) {
      root    = config.root
      isDev   = config.command === "serve"
      resolvedMode = mode ?? (isDev ? "runtime" : "zero-runtime")
    },

    transform(source: string, id: string) {
      // Strip query strings (e.g. ?t=timestamp from Vite HMR)
      const filepath = id.split("?")[0]

      if (!include.test(filepath)) return null
      if (exclude.test(filepath))  return null
      if (!shouldProcess(filepath)) return null

      const result = transformTw(source, {
        ...transformOpts,
        mode: resolvedMode,
        filename: filepath,
        addDataAttr: transformOpts.addDataAttr ?? isDev,
      })

      if (!result.changed) return null

      return {
        code: result.code,
        map: null, // source maps: future enhancement
      }
    },

    buildEnd() {
      if (!generateSafelist || isDev) return

      runSafelistGeneration({
        scanDirs: scanDirs.map(d => path.resolve(root, d)),
        outputPath: path.resolve(root, safelistOutput),
        cwd: root,
      })
    },

    // HMR: re-transform on save
    handleHotUpdate({ file, server }: any) {
      if (!include.test(file)) return
      server.ws.send({ type: "full-reload" })
    },
  }
}
