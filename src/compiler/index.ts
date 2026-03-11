/**
 * tailwind-styled-v4/compiler
 *
 * Build-time tools. Import from this sub-path in config files only,
 * not in your application code (Node.js / fs access).
 *
 * @example
 * // next.config.ts
 * import { withTailwindStyled } from "tailwind-styled-v4/compiler"
 *
 * // vite.config.ts
 * import { tailwindStyledPlugin } from "tailwind-styled-v4/compiler"
 */

export { withTailwindStyled, swcPlugin, runSafelistGeneration } from "./swcPlugin"
export { tailwindStyledPlugin }  from "./vitePlugin"
export { transformTw, extractTwClasses, shouldProcess } from "./transformTw"
export { transformSource, extractAllClasses, transformBatch } from "./astTransform"
export { generateSafelist }      from "../build/generateSafelist"
export type { SwcPluginOptions } from "./swcPlugin"
export type { VitePluginOptions } from "./vitePlugin"
export type { TransformOptions, TransformResult } from "./transformTw"
