import { cookies } from "next/headers";
import { CART_COOKIE } from "./schema";
import type { Locale } from "./i18n";
import { getProductsByIds, type ProductCard } from "./store";

export const SHIPPING_FLAT = 180000;
export const FREE_SHIPPING_THRESHOLD = 50_000_000;
export const TAX_RATE = 0.1;

export type CartLine = { id: number; qty: number };

export type CartItem = { product: ProductCard; qty: number; lineTotal: number };

export type CartSummary = {
  items: CartItem[];
  count: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  hasQuoteOnly: boolean;
};

export function parseCart(raw: string | undefined): CartLine[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((part) => {
      const [id, qty] = part.split("x");
      const productId = Number.parseInt(id ?? "", 10);
      const quantity = Number.parseInt(qty ?? "", 10);
      if (!Number.isFinite(productId) || !Number.isFinite(quantity)) return null;
      if (productId <= 0 || quantity <= 0) return null;
      return { id: productId, qty: Math.min(quantity, 9999) };
    })
    .filter((line): line is CartLine => line !== null);
}

export function serializeCart(lines: CartLine[]): string {
  return lines
    .filter((line) => line.qty > 0)
    .map((line) => `${line.id}x${line.qty}`)
    .join(",");
}

export async function readCart(): Promise<CartLine[]> {
  const store = await cookies();
  return parseCart(store.get(CART_COOKIE)?.value);
}

export async function writeCart(lines: CartLine[]): Promise<void> {
  const store = await cookies();
  store.set(CART_COOKIE, serializeCart(lines), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearCart(): Promise<void> {
  const store = await cookies();
  store.delete(CART_COOKIE);
}

export function summarise(items: CartItem[]): CartSummary {
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const tax = Math.round(subtotal * TAX_RATE);
  return {
    items,
    count,
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
    hasQuoteOnly: items.some((item) => item.product.price <= 0),
  };
}

export async function getCart(locale: Locale): Promise<CartSummary> {
  const lines = await readCart();
  if (lines.length === 0) return summarise([]);

  const products = await getProductsByIds(
    locale,
    lines.map((line) => line.id),
  );
  const byId = new Map(products.map((product) => [product.id, product]));

  const items = lines
    .map((line) => {
      const product = byId.get(line.id);
      if (!product) return null;
      return { product, qty: line.qty, lineTotal: product.price * line.qty };
    })
    .filter((item): item is CartItem => item !== null);

  return summarise(items);
}

export async function getCartCount(): Promise<number> {
  const lines = await readCart();
  return lines.reduce((sum, line) => sum + line.qty, 0);
}
