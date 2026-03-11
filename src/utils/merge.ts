import { twMerge } from "tailwind-merge"

/**
 * Merge Tailwind classes safely
 */
export function mergeClasses(...classes: (string | undefined)[]) {
  return twMerge(...classes.filter(Boolean))
}