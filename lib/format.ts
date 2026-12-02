import type { Locale } from "./i18n";
import { t } from "./i18n";

const numberFormat = new Intl.NumberFormat("en-US");

export function num(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === "") return "—";
  const n = typeof value === "string" ? Number(value) : value;
  if (!Number.isFinite(n)) return "—";
  return numberFormat.format(n);
}

export function money(value: number | null | undefined, locale: Locale): string {
  if (value === null || value === undefined || value <= 0) return t(locale).product.priceOnRequest;
  return `${numberFormat.format(value)} ${t(locale).common.tomans}`;
}

export function moneyShort(value: number, locale: Locale): string {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    const rounded = millions >= 10 ? Math.round(millions) : Math.round(millions * 10) / 10;
    return `${numberFormat.format(rounded)} M ${t(locale).common.tomans}`;
  }
  return money(value, locale);
}

export function ceilDiv(a: number, b: number): number {
  return Math.ceil(a / b);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function digitsToLatin(value: string): string {
  const map: Record<string, string> = {
    "۰": "0",
    "۱": "1",
    "۲": "2",
    "۳": "3",
    "۴": "4",
    "۵": "5",
    "۶": "6",
    "۷": "7",
    "۸": "8",
    "۹": "9",
    "٠": "0",
    "١": "1",
    "٢": "2",
    "٣": "3",
    "٤": "4",
    "٥": "5",
    "٦": "6",
    "٧": "7",
    "٨": "8",
    "٩": "9",
  };
  return value.replace(/[۰-۹٠-٩]/g, (d) => map[d] ?? d);
}

export function toInt(value: string | null | undefined, fallback = 0): number {
  if (!value) return fallback;
  const parsed = Number.parseInt(digitsToLatin(value).replace(/[^\d-]/g, ""), 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  return iso.slice(0, 10);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
