/**
 * lib/utils.ts — shadcn/ui compatible utilities
 *
 * cn() adalah standar shadcn/ui untuk merge Tailwind classes.
 * Di sini kita expose versi yang terintegrasi dengan tailwind-styled-v4.
 */
import { type ClassValue, clsx } from "clsx"
import { twMerge }               from "tailwind-merge"

/**
 * cn() — class merger standar shadcn/ui.
 * Combine clsx + tailwind-merge untuk class deduplication.
 *
 * @example
 * cn("p-4", isActive && "bg-blue-500", "p-6")
 * → "bg-blue-500 p-6"  (p-4 di-override oleh p-6 via twMerge)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Type helper untuk variant props.
 * Dipakai di shadcn/ui komponen.
 */
export type VariantProps<T extends (...args: any) => any> =
  Parameters<T>[0] extends infer P ? Omit<P, keyof {}> : never
