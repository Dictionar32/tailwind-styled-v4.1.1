/**
 * tailwind-styled-v4 — transformTw
 *
 * Low-level transform used by all build plugins.
 * Wraps astTransform with file-type filtering and source-map passthrough.
 */

import { transformSource, extractAllClasses, TransformOptions, TransformResult } from "./astTransform"

export type { TransformOptions, TransformResult }

// File extensions we process
const PROCESSABLE_EXTS = /\.(tsx|ts|jsx|js|mts|mjs)$/

/**
 * Transform a single file's source code.
 * Returns unchanged code for non-JS/TS files.
 */
export function transformTw(
  source: string,
  opts: TransformOptions & { filepath?: string } = {}
): TransformResult {
  const { filepath = "" } = opts

  // Skip non-JS/TS files
  if (filepath && !PROCESSABLE_EXTS.test(filepath)) {
    return { code: source, classes: [], changed: false }
  }

  // Skip files that clearly don't use tw
  if (!source.includes("tw") && !source.includes("tailwind-styled")) {
    return { code: source, classes: [], changed: false }
  }

  return transformSource(source, opts)
}

/**
 * Extract all Tailwind classes from source without transforming.
 * Used for safelist generation.
 */
export function extractTwClasses(source: string): string[] {
  return extractAllClasses(source)
}

/**
 * Check whether a file should be processed by the transform.
 */
export function shouldProcess(filepath: string): boolean {
  if (!PROCESSABLE_EXTS.test(filepath)) return false
  if (filepath.includes("node_modules")) return false
  if (filepath.includes(".d.ts")) return false
  return true
}
