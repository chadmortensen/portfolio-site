import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * The site's type styles (src/index.css, built from tokens/styles.json). Each one
 * sets size, weight and line height. tailwind-merge has to know they are sizes:
 * otherwise it reads `text-body` as a text color and drops it when a class like
 * `text-text-secondary` comes after it.
 */
export const TYPE_STYLES = [
  "display",
  "headline",
  "title",
  "title2",
  "case-study-title",
  "case-study-label",
  "case-study-body",
  "body",
  "nav",
  "caption",
] as const

export type TypeStyle = (typeof TYPE_STYLES)[number]

const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: [...TYPE_STYLES] }] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
