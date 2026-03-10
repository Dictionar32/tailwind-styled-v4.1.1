#!/usr/bin/env ts-node
/**
 * tailwind-styled-v4 — Extract CSS Script
 *
 * Scans seluruh project, extract semua Tailwind classes yang dipakai,
 * dan output ke berbagai format untuk integrasi build tool.
 *
 * Run: npm run build:safelist
 *
 * Output formats:
 *   - tailwind.safelist.json     → untuk tailwind.config.ts
 *   - tailwind.safelist.txt      → plain text, satu class per baris
 *   - tailwind.classes.report.json → per-file breakdown
 */

import fs   from "fs"
import path from "path"
import { extractAllClasses } from "../src/compiler/astTransform"

// ─────────────────────────────────────────────────────────────────────────────
// Config
// ─────────────────────────────────────────────────────────────────────────────

const CWD        = process.cwd()
const SCAN_DIRS  = ["src","app","pages","components","features","lib","ui"]
const SKIP_DIRS  = ["node_modules",".next",".git","dist","build",".turbo","coverage","__tests__"]
const EXTENSIONS = /\.(tsx|ts|jsx|js|mdx)$/

// ─────────────────────────────────────────────────────────────────────────────
// Scanner
// ─────────────────────────────────────────────────────────────────────────────

function walkDir(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  const results: string[] = []

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.includes(entry.name)) continue
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) results.push(...walkDir(fullPath))
    else if (EXTENSIONS.test(entry.name)) results.push(fullPath)
  }

  return results
}

// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────

console.log("[tailwind-styled-v4] Scanning project...\n")

const allClasses = new Set<string>()
const byFile: Record<string, { count: number; classes: string[] }> = {}
let totalFiles = 0
let skippedFiles = 0

for (const dir of SCAN_DIRS) {
  const absDir = path.resolve(CWD, dir)
  const files  = walkDir(absDir)

  for (const file of files) {
    try {
      const source  = fs.readFileSync(file, "utf-8")
      const classes = extractAllClasses(source)
      totalFiles++

      if (classes.length > 0) {
        classes.forEach(c => allClasses.add(c))
        const relPath  = path.relative(CWD, file)
        byFile[relPath] = { count: classes.length, classes }
      }
    } catch {
      skippedFiles++
    }
  }
}

const sorted = Array.from(allClasses).sort()

// ── Write JSON safelist ─────────────────────────────────────────────────────
const jsonOutput = {
  safelist:    sorted,
  count:       sorted.length,
  fileCount:   totalFiles,
  skipped:     skippedFiles,
  generatedAt: new Date().toISOString(),
  generator:   "tailwind-styled-v4",
}
fs.writeFileSync(
  path.resolve(CWD, "tailwind.safelist.json"),
  JSON.stringify(jsonOutput, null, 2)
)

// ── Write plain text ────────────────────────────────────────────────────────
fs.writeFileSync(
  path.resolve(CWD, "tailwind.safelist.txt"),
  sorted.join("\n")
)

// ── Write report ────────────────────────────────────────────────────────────
const topFiles = Object.entries(byFile)
  .sort(([,a],[,b]) => b.count - a.count)
  .slice(0, 20)

const report = {
  summary: {
    totalClasses:    sorted.length,
    totalFiles,
    filesWithClasses: Object.keys(byFile).length,
    generatedAt:      new Date().toISOString(),
  },
  topFiles: Object.fromEntries(topFiles),
}
fs.writeFileSync(
  path.resolve(CWD, "tailwind.classes.report.json"),
  JSON.stringify(report, null, 2)
)

// ── Console output ───────────────────────────────────────────────────────────
console.log(`✓ Extraction complete\n`)
console.log(`  Total classes:   ${sorted.length.toLocaleString()}`)
console.log(`  Files scanned:   ${totalFiles}`)
console.log(`  Files matched:   ${Object.keys(byFile).length}`)
console.log(`  Skipped:         ${skippedFiles}\n`)
console.log(`  Outputs:`)
console.log(`    tailwind.safelist.json`)
console.log(`    tailwind.safelist.txt`)
console.log(`    tailwind.classes.report.json\n`)
console.log(`Usage in tailwind.config.ts:`)
console.log(`  import safelist from "./tailwind.safelist.json"`)
console.log(`  export default { safelist: safelist.safelist }`)
