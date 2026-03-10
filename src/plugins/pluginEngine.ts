/**
 * tailwind-styled-v4 — Plugin Engine
 *
 * Allows extending the prop system with custom prop resolvers.
 *
 * @example
 * registerPlugin({
 *   name: "motion",
 *   props: {
 *     animate: v => `animate-${v}`,
 *     motion:  v => `motion-${v}`,
 *   }
 * })
 */

type PluginResolver = (value: any) => string

export type TailwindPlugin = {
  name:  string
  props: Record<string, PluginResolver>
  /** Optional: called once when plugin registers */
  onRegister?: () => void
}

const plugins: Map<string, TailwindPlugin> = new Map()

export function addPlugin(plugin: TailwindPlugin): void {
  if (plugins.has(plugin.name)) {
    console.warn(`[tailwind-styled-v4] Plugin "${plugin.name}" already registered — overwriting`)
  }
  plugins.set(plugin.name, plugin)
  plugin.onRegister?.()
}

export function getPlugin(name: string): TailwindPlugin | undefined {
  return plugins.get(name)
}

export function listPlugins(): string[] {
  return Array.from(plugins.keys())
}

export function resolvePluginProps(props: Record<string, any>): string {
  const classes: string[] = []

  for (const plugin of plugins.values()) {
    for (const key in plugin.props) {
      if (props[key] !== undefined) {
        const cls = plugin.props[key](props[key])
        if (cls) classes.push(cls)
      }
    }
  }

  return classes.join(" ").trim()
}
