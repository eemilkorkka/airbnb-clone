import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function toDecade(year: number): string {
  const decade = Math.floor(year / 10) % 10 * 10;
  return `${decade === 0 ? '00' : decade}s`;
}
