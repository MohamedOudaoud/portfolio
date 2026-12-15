import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's default theme. The custom type scale in
 * globals.css (`text-body`, `text-title`, …) is registered here so it is treated
 * as a font size, not a color: otherwise `text-body text-muted` would drop one.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["small", "body", "lead", "heading", "title", "display"],
      radius: ["control", "card"],
    },
  },
});

/** Merge conditional class names and resolve conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
