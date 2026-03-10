/**
 * tailwind-styled-v4 — Theme Types
 */

export interface ThemeColors {
  primary?:        string
  "primary-hover"?: string
  "primary-light"?: string
  secondary?:      string
  success?:        string
  warning?:        string
  danger?:         string
  info?:           string
  foreground?:     string
  background?:     string
  surface?:        string
  "surface-2"?:    string
  muted?:          string
  border?:         string
  [key: string]:   string | undefined
}

export interface ThemeSpacing {
  xs?:    string
  sm?:    string
  md?:    string
  lg?:    string
  xl?:    string
  [key: string]: string | undefined
}

export interface ThemeRadius {
  none?:   string
  card?:   string
  button?: string
  badge?:  string
  input?:  string
  [key: string]: string | undefined
}

export interface FullTheme {
  colors?:   ThemeColors
  spacing?:  ThemeSpacing
  radius?:   ThemeRadius
  shadow?:   Record<string, string>
  font?:     Record<string, string>
  fontSize?: Record<string, string>
  duration?: Record<string, string>
  opacity?:  Record<string, string>
  [key: string]: Record<string, string | undefined> | undefined
}
