/**
 * tailwind-styled-v4 — registerPlugin
 *
 * Public API for adding custom prop resolvers.
 */

import { addPlugin, TailwindPlugin } from "./pluginEngine"

export function registerPlugin(plugin: TailwindPlugin): void {
  if (!plugin.name || typeof plugin.name !== "string") {
    throw new Error("[tailwind-styled-v4] Plugin must have a non-empty string name")
  }
  if (!plugin.props || typeof plugin.props !== "object") {
    throw new Error(`[tailwind-styled-v4] Plugin "${plugin.name}" must define a props object`)
  }
  addPlugin(plugin)
}
