import { all, first, run } from "./db";
import type { CartSummary } from "./cart";

export type OrderRow = {
  id: number;
  number: string;
  status: string;
  locale: string;
  customer_name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  postal: string;
  note: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  created_at: string;
};

export type OrderItemRow = {
  id: number;
  sku: string;
  name: string;
  unit_price: number;
  quantity: number;
  line_total: number;
};

function orderNumber(): string {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate(),
  ).padStart(2, "0")}`;
  const random = Math.floor(Math.random() * 9000 + 1000);
  return `PS-${stamp}-${random}`;
}

export type OrderInput = {
  locale: string;
  customer_name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  postal: string;
  note: string;
  cart: CartSummary;
};

export async function createOrder(input: OrderInput): Promise<string> {
  const number = orderNumber();
  const createdAt = new Date().toISOString();

  await run(
    `INSERT INTO orders (number, status, locale, customer_name, company, email, phone, city, address, postal, note, subtotal, shipping, tax, total, created_at)
     VALUES (?, 'pending', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      number,
      input.locale,
      input.customer_name,
      input.company,
      input.email,
      input.phone,
      input.city,
      input.address,
      input.postal,
      input.note,
      input.cart.subtotal,
      input.cart.shipping,
      input.cart.tax,
      input.cart.total,
      createdAt,
    ],
  );

  const created = await first<{ id: number }>(`SELECT id FROM orders WHERE number = ?`, [number]);
  if (!created) throw new Error("Order could not be created");

  for (const item of input.cart.items) {
    await run(
      `INSERT INTO order_items (order_id, product_id, sku, name, unit_price, quantity, line_total)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        created.id,
        item.product.id,
        item.product.sku,
        item.product.name,
        item.product.price,
        item.qty,
        item.lineTotal,
      ],
    );
  }

  for (const item of input.cart.items) {
    if (item.product.stock > 0) {
      await run(`UPDATE products SET stock = MAX(stock - ?, 0) WHERE id = ?`, [item.qty, item.product.id]);
    }
  }

  return number;
}

export async function getOrder(number: string): Promise<OrderRow | null> {
  return first<OrderRow>(`SELECT * FROM orders WHERE number = ?`, [number]);
}

export async function getOrderItems(orderId: number): Promise<OrderItemRow[]> {
  return all<OrderItemRow>(
    `SELECT id, sku, name, unit_price, quantity, line_total FROM order_items WHERE order_id = ? ORDER BY id ASC`,
    [orderId],
  );
}

export async function getRecentOrders(limit = 25): Promise<OrderRow[]> {
  return all<OrderRow>(`SELECT * FROM orders ORDER BY id DESC LIMIT ?`, [limit]);
}

export async function updateOrderStatus(id: number, status: string): Promise<void> {
  await run(`UPDATE orders SET status = ? WHERE id = ?`, [status, id]);
}

export async function getQuotes(limit = 25) {
  return all<{
    id: number;
    number: string;
    status: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    items: string;
    message: string;
    created_at: string;
  }>(`SELECT * FROM quotes ORDER BY id DESC LIMIT ?`, [limit]);
}

export async function createQuote(input: {
  locale: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  items: string;
  message: string;
}): Promise<string> {
  const now = new Date();
  const number = `RFQ-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}-${Math.floor(
    Math.random() * 9000 + 1000,
  )}`;
  await run(
    `INSERT INTO quotes (number, status, locale, name, company, email, phone, items, message, created_at)
     VALUES (?, 'new', ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      number,
      input.locale,
      input.name,
      input.company,
      input.email,
      input.phone,
      input.items,
      input.message,
      now.toISOString(),
    ],
  );
  return number;
}

export async function getDashboardCounts() {
  const row = await first<{
    products: number;
    orders: number;
    quotes: number;
    articles: number;
    revenue: number;
    lowStock: number;
  }>(
    `SELECT
      (SELECT COUNT(*) FROM products) AS products,
      (SELECT COUNT(*) FROM orders) AS orders,
      (SELECT COUNT(*) FROM quotes) AS quotes,
      (SELECT COUNT(*) FROM articles) AS articles,
      (SELECT COALESCE(SUM(total), 0) FROM orders) AS revenue,
      (SELECT COUNT(*) FROM products WHERE stock = 0) AS lowStock`,
  );
  return {
    products: Number(row?.products ?? 0),
    orders: Number(row?.orders ?? 0),
    quotes: Number(row?.quotes ?? 0),
    articles: Number(row?.articles ?? 0),
    revenue: Number(row?.revenue ?? 0),
    lowStock: Number(row?.lowStock ?? 0),
  };
}
