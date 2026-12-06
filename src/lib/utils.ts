import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// The custom font-size tokens from globals.css, so merging treats them as sizes, not colours.
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ['micro', 'label', 'title', 'wordmark', 'wordmark-lg', 'wordmark-sm', 'display', 'h2', 'h3', 'lead', 'body', 'small'] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
