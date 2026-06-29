import { clsx, type ClassValue } from "clsx"
import { isWeekend } from "date-fns/isWeekend";
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function toDecade(year: number): string {
  const decade = Math.floor(year / 10) % 10 * 10;
  return `${decade === 0 ? '00' : decade}s`;
}

export async function fileFromUrl(url: string, filename: string): Promise<File> {
  const response = await fetch(url);
  const blob = await response.blob();
  return new File([blob], filename, { type: blob.type });
}

export const getCurrencySymbol = (currencyCode: string): string => {
  return (0).toLocaleString("en", { style: "currency", currency: currencyCode, minimumFractionDigits: 0 })
    .replace(/\d/g, "").trim();
}