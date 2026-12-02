"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { toInt } from "@/lib/format";
import { readCart, writeCart, getCart, clearCart } from "@/lib/cart";
import { createOrder, createQuote, updateOrderStatus } from "@/lib/orders";
import { createSession, clearSession } from "@/lib/auth";
import { getDb, run } from "@/lib/db";

function field(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function addToCartAction(data: FormData) {
  const locale = field(data, "locale") || "fa";
  const id = toInt(field(data, "id"));
  const qty = Math.max(1, toInt(field(data, "qty"), 1));
  if (id <= 0) redirect(`/${locale}/cart`);

  const lines = await readCart();
  const existing = lines.find((line) => line.id === id);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, 9999);
  } else {
    lines.push({ id, qty });
  }
  await writeCart(lines);
  redirect(`/${locale}/cart?added=${id}`);
}

export async function updateCartAction(data: FormData) {
  const locale = field(data, "locale") || "fa";
  const id = toInt(field(data, "id"));
  const qty = toInt(field(data, "qty"), 1);
  const lines = await readCart();
  const next = qty <= 0 ? lines.filter((line) => line.id !== id) : lines.map((line) => (line.id === id ? { ...line, qty } : line));
  await writeCart(next);
  redirect(`/${locale}/cart`);
}

export async function removeFromCartAction(data: FormData) {
  const locale = field(data, "locale") || "fa";
  const id = toInt(field(data, "id"));
  const lines = await readCart();
  await writeCart(lines.filter((line) => line.id !== id));
  redirect(`/${locale}/cart`);
}

export async function placeOrderAction(data: FormData) {
  const locale = field(data, "locale") || "fa";
  const cart = await getCart(locale as "fa" | "en" | "ar");
  if (cart.items.length === 0) redirect(`/${locale}/cart`);

  const name = field(data, "customer_name");
  const phone = field(data, "phone");
  const city = field(data, "city");
  const address = field(data, "address");

  if (!name || !phone || !city || !address) {
    redirect(`/${locale}/checkout?error=1`);
  }

  const number = await createOrder({
    locale,
    customer_name: name,
    company: field(data, "company"),
    email: field(data, "email"),
    phone,
    city,
    address,
    postal: field(data, "postal"),
    note: field(data, "note"),
    cart,
  });

  await clearCart();
  redirect(`/${locale}/order/${number}`);
}

export async function quoteAction(data: FormData) {
  const locale = field(data, "locale") || "fa";
  const name = field(data, "name");
  const phone = field(data, "phone");
  const items = field(data, "items");
  if (!name || !phone || !items) {
    redirect(`/${locale}/quote?error=1`);
  }

  const number = await createQuote({
    locale,
    name,
    company: field(data, "company"),
    email: field(data, "email"),
    phone,
    items,
    message: field(data, "message"),
  });

  redirect(`/${locale}/quote?ref=${number}`);
}

export async function adminLoginAction(data: FormData) {
  const { adminPassword } = await import("@/lib/auth");
  const password = field(data, "password");
  if (password !== adminPassword()) {
    redirect("/admin/login?error=1");
  }
  await createSession();
  redirect("/admin");
}

export async function adminLogoutAction() {
  await clearSession();
  redirect("/admin/login");
}

export async function saveProductAction(data: FormData) {
  const id = toInt(field(data, "id"));
  const specs = field(data, "specs")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [label, ...rest] = line.split("|");
      return { fa: (label ?? "").trim(), en: (label ?? "").trim(), ar: (label ?? "").trim(), v: rest.join("|").trim() };
    });

  const values = [
    field(data, "slug"),
    field(data, "sku"),
    toInt(field(data, "category_id"), 1),
    toInt(field(data, "brand_id")) || null,
    toInt(field(data, "price")),
    toInt(field(data, "stock")),
    toInt(field(data, "lead_days")),
    toInt(field(data, "moq"), 1),
    toInt(field(data, "pack_size"), 1),
    field(data, "unit") || "عدد",
    field(data, "drawing") || "generic",
    JSON.stringify(specs),
    field(data, "featured") === "1" ? 1 : 0,
  ];

  const db = await getDb();

  if (id > 0) {
    await run(
      `UPDATE products SET slug = ?, sku = ?, category_id = ?, brand_id = ?, price = ?, stock = ?, lead_days = ?,
        moq = ?, pack_size = ?, unit = ?, drawing = ?, specs_json = ?, featured = ? WHERE id = ?`,
      [...values, id],
    );
  } else {
    await run(
      `INSERT INTO products (slug, sku, category_id, brand_id, price, stock, lead_days, moq, pack_size, unit, drawing, specs_json, featured, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [...values, new Date().toISOString()],
    );
  }

  const productRow = await db
    .prepare("SELECT id FROM products WHERE slug = ?")
    .bind(field(data, "slug"))
    .first<{ id: number }>();

  const productId = id > 0 ? id : productRow?.id;
  if (productId) {
    for (const locale of ["fa", "en", "ar"] as const) {
      const name = field(data, `name_${locale}`) || field(data, "name_fa") || field(data, "sku");
      const summary = field(data, `summary_${locale}`) || field(data, "summary_fa");
      const description = field(data, `description_${locale}`) || summary;
      await run(
        `INSERT INTO product_i18n (product_id, locale, name, summary, description, meta_title, meta_description)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(product_id, locale) DO UPDATE SET name = excluded.name, summary = excluded.summary,
           description = excluded.description, meta_title = excluded.meta_title, meta_description = excluded.meta_description`,
        [productId, locale, name, summary, description, name, summary],
      );
    }
  }

  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProductAction(data: FormData) {
  const id = toInt(field(data, "id"));
  if (id > 0) {
    await run("DELETE FROM product_i18n WHERE product_id = ?", [id]);
    await run("DELETE FROM products WHERE id = ?", [id]);
  }
  redirect("/admin/products");
}

export async function setOrderStatusAction(data: FormData) {
  const id = toInt(field(data, "id"));
  const status = field(data, "status") || "pending";
  if (id > 0) await updateOrderStatus(id, status);
  redirect("/admin/orders");
}
