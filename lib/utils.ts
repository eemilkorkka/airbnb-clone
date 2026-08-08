import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, isSameYear, isSameMonth } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function toDecade(year: number): string {
  const decade = Math.floor(year / 10) % 10 * 10;
  return `${decade === 0 ? '00' : decade}s`;
}

export const getCurrencySymbol = (country: string): string => {
  const countryCode = countryCodes[country];
  const currency = countryToCurrency[countryCode as keyof typeof countryToCurrency];
  return (0).toLocaleString("en", { style: "currency", currency: currency, minimumFractionDigits: 0 })
    .replace(/\d/g, "").trim();
}

export const getCurrency = (country: string): string => {
  const countryCode = countryCodes[country];
  return countryToCurrency[countryCode as keyof typeof countryToCurrency];
}

import { countryCodes, countryToCurrency } from "@/constants/regions";
export function formatDateRange(start: Date, end: Date): string {
  const sameYear = isSameYear(start, end);
  const sameMonth = isSameMonth(start, end);

  if (sameYear && sameMonth) {
    return `${format(start, 'MMM d')} - ${format(end, 'd')}`;
  }

  if (sameYear) {
    return `${format(start, 'MMM d')} - ${format(end, 'MMM d')}`;
  }

  return `${format(start, 'MMM d, yyyy')} - ${format(end, 'MMM d, yyyy')}`;
}