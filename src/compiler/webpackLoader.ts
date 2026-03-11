/**
 * tailwind-styled-v4 — Webpack Loader
 *
 * Used internally by withTailwindStyled (Next.js) and can be used
 * directly in any webpack config.
 *
 * Manual webpack usage:
 * ─────────────────────────────────────────────────────────────
 * // webpack.config.js
 * module.exports = {
 *   module: {
 *     rules: [{
 *       test: /\.(tsx|ts|jsx|js)$/,
 *       exclude: /node_modules/,
 *       use: [{
 *         loader: "tailwind-styled-v4/webpack-loader",
 *         options: { mode: "zero-runtime" }
 *       }]
 *     }]
 *   }
 * }
 * ─────────────────────────────────────────────────────────────
 */

import { transformTw, shouldProcess, TransformOptions } from "./transformTw"

interface LoaderContext {
  getOptions(): TransformOptions & { filepath?: string }
  resourcePath: string
  async(): (err: Error | null, result?: string) => void
  cacheable(flag: boolean): void
}

/**
 * Webpack loader function.
 * Compatible with webpack 4 and webpack 5.
 */
module.exports = function tailwindStyledLoader(
  this: LoaderContext,
  source: string
): void {
  const callback = this.async()
  const opts     = this.getOptions() ?? {}
  const filepath = this.resourcePath

  // Tell webpack this loader's output is cacheable
  this.cacheable(true)

  if (!shouldProcess(filepath)) {
    callback(null, source)
    return
  }

  try {
    const result = transformTw(source, { ...opts, filepath })
    callback(null, result.code)
  } catch (err) {
    callback(err instanceof Error ? err : new Error(String(err)))
  }
}

module.exports.raw = false
