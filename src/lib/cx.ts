import clsx, { type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Combines conditional classes and removes conflicting Tailwind utilities.
export function cn(...values: ClassValue[]) {
  return twMerge(clsx(values))
}

// Preserve the current import name while the existing components migrate.
export const cx = cn
