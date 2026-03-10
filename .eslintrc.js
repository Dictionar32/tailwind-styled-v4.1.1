/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  env: {
    browser:  true,
    node:     true,
    es2022:   true,
  },
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType:  "module",
    ecmaFeatures: { jsx: true },
    project: ["./tsconfig.json", "./tsconfig.test.json"],
  },
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:react/jsx-runtime",          // React 17+ JSX transform
  ],
  plugins: ["@typescript-eslint", "react", "react-hooks"],
  settings: {
    react: { version: "detect" },
  },
  rules: {
    // ── TypeScript ─────────────────────────────────────────────────────────
    "@typescript-eslint/no-explicit-any":         "off",   // library perlu any
    "@typescript-eslint/no-unused-vars":          ["warn", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    "@typescript-eslint/ban-ts-comment":          "off",
    "@typescript-eslint/no-non-null-assertion":   "off",
    "@typescript-eslint/consistent-type-imports": ["warn", { prefer: "type-imports" }],
    "@typescript-eslint/no-empty-interface":      "off",
    "@typescript-eslint/no-empty-object-type":    "off",

    // ── React ──────────────────────────────────────────────────────────────
    "react-hooks/rules-of-hooks":    "error",
    "react-hooks/exhaustive-deps":   "warn",
    "react/prop-types":              "off",   // pakai TypeScript
    "react/display-name":            "off",

    // ── General ────────────────────────────────────────────────────────────
    "no-console":  ["warn", { allow: ["warn", "error", "info"] }],
    "no-debugger": "error",
    "no-unused-vars": "off",  // delegated ke @typescript-eslint/no-unused-vars
    "prefer-const": "warn",
    "eqeqeq":       ["error", "always"],
    "no-var":        "error",
  },
  overrides: [
    // Scripts — Node.js, boleh console
    {
      files: ["scripts/**/*.ts", "src/build/**/*.ts", "src/compiler/**/*.ts"],
      rules: {
        "no-console": "off",
        "@typescript-eslint/no-var-requires": "off",
      },
    },
    // Tests — lebih longgar
    {
      files: ["tests/**/*.ts"],
      rules: {
        "@typescript-eslint/no-unused-vars": "off",
        "no-console": "off",
      },
    },
    // Examples — boleh console
    {
      files: ["examples/**/*.tsx", "examples/**/*.ts"],
      rules: { "no-console": "off" },
    },
  ],
  ignorePatterns: [
    "dist/",
    "node_modules/",
    "*.d.ts",
    "src/types/tailwind.generated.ts",  // generated file
    ".next/",
    "coverage/",
  ],
}
