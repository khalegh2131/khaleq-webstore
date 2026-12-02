import type { Locale } from "./i18n";
import { all, first } from "./db";

export type Spec = { fa: string; en: string; ar: string; v: string };

export type CategoryRow = {
  id: number;
  slug: string;
  drawing: string;
  name: string;
  blurb: string;
  total: number;
};

export type ProductCard = {
  id: number;
  slug: string;
  sku: string;
  name: string;
  summary: string;
  price: number;
  stock: number;
  lead_days: number;
  moq: number;
  pack_size: number;
  unit: string;
  drawing: string;
  featured: number;
  specs_json: string;
  brand: string | null;
  brand_slug: string | null;
  category_slug: string;
  category_name: string;
};

export type ProductDetail = ProductCard & {
  description: string;
  specs_json: string;
  category_id: number;
  brand_id: number | null;
  updated_at: string;
};

export type ArticleCard = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  published_at: string;
  reading_minutes: number;
  tag: string;
  author: string;
};

const CARD_COLUMNS = `
  p.id, p.slug, p.sku, p.price, p.stock, p.lead_days, p.moq, p.pack_size, p.unit,
  p.drawing, p.featured, p.specs_json,
  i.name, i.summary,
  b.name AS brand, b.slug AS brand_slug,
  c.slug AS category_slug, c2.name AS category_name
`;

const CARD_JOINS = `
  FROM products p
  JOIN product_i18n i ON i.product_id = p.id AND i.locale = ?
  JOIN categories c ON c.id = p.category_id
  JOIN category_i18n c2 ON c2.category_id = c.id AND c2.locale = ?
  LEFT JOIN brands b ON b.id = p.brand_id
`;

export async function getCategories(locale: Locale): Promise<CategoryRow[]> {
  return all<CategoryRow>(
    `SELECT c.id, c.slug, c.drawing, ci.name, ci.blurb,
            (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS total
     FROM categories c
     JOIN category_i18n ci ON ci.category_id = c.id AND ci.locale = ?
     ORDER BY c.sort_order ASC`,
    [locale],
  );
}

export async function getCategory(locale: Locale, slug: string): Promise<CategoryRow | null> {
  return first<CategoryRow>(
    `SELECT c.id, c.slug, c.drawing, ci.name, ci.blurb, ci.meta_title, ci.meta_description,
            (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS total
     FROM categories c
     JOIN category_i18n ci ON ci.category_id = c.id AND ci.locale = ?
     WHERE c.slug = ?`,
    [locale, slug],
  );
}

export async function getBrands(): Promise<Array<{ id: number; slug: string; name: string; country: string }>> {
  return all(`SELECT id, slug, name, country FROM brands ORDER BY name ASC`);
}

export async function getBrandsForCategory(categorySlug: string) {
  return all<{ slug: string; name: string; total: number }>(
    `SELECT b.slug, b.name, COUNT(*) AS total
     FROM products p
     JOIN brands b ON b.id = p.brand_id
     JOIN categories c ON c.id = p.category_id
     WHERE c.slug = ?
     GROUP BY b.id
     ORDER BY b.name ASC`,
    [categorySlug],
  );
}

export type CatalogQuery = {
  categorySlug?: string;
  brands?: string[];
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
  q?: string;
  sort?: "default" | "price-asc" | "price-desc" | "newest";
  page?: number;
  perPage?: number;
};

export async function getCatalog(
  locale: Locale,
  query: CatalogQuery,
): Promise<{ items: ProductCard[]; total: number; page: number; pages: number }> {
  const perPage = query.perPage ?? 12;
  const page = Math.max(1, query.page ?? 1);
  const where: string[] = ["1 = 1"];
  const params: unknown[] = [locale, locale];

  if (query.categorySlug) {
    where.push("c.slug = ?");
    params.push(query.categorySlug);
  }
  if (query.brands && query.brands.length > 0) {
    where.push(`b.slug IN (${query.brands.map(() => "?").join(",")})`);
    params.push(...query.brands);
  }
  if (query.inStock) {
    where.push("p.stock > 0");
  }
  if (typeof query.minPrice === "number" && query.minPrice > 0) {
    where.push("p.price >= ?");
    params.push(query.minPrice);
  }
  if (typeof query.maxPrice === "number" && query.maxPrice > 0) {
    where.push("p.price > 0 AND p.price <= ?");
    params.push(query.maxPrice);
  }
  if (query.q) {
    const term = `%${query.q.trim()}%`;
    where.push("(i.name LIKE ? OR p.sku LIKE ? OR i.summary LIKE ? OR b.name LIKE ?)");
    params.push(term, term, term, term);
  }

  const orderBy =
    query.sort === "price-asc"
      ? "p.price = 0 ASC, p.price ASC"
      : query.sort === "price-desc"
        ? "p.price DESC"
        : query.sort === "newest"
          ? "p.id DESC"
          : "p.featured DESC, p.stock DESC, p.id ASC";

  const whereSql = where.join(" AND ");

  const totalRow = await first<{ total: number }>(
    `SELECT COUNT(*) AS total ${CARD_JOINS} WHERE ${whereSql}`,
    params,
  );
  const total = Number(totalRow?.total ?? 0);

  const items = await all<ProductCard>(
    `SELECT ${CARD_COLUMNS} ${CARD_JOINS} WHERE ${whereSql}
     ORDER BY ${orderBy}
     LIMIT ? OFFSET ?`,
    [...params, perPage, (page - 1) * perPage],
  );

  return { items, total, page, pages: Math.max(1, Math.ceil(total / perPage)) };
}

export async function getFeatured(locale: Locale, limit = 8): Promise<ProductCard[]> {
  return all<ProductCard>(
    `SELECT ${CARD_COLUMNS} ${CARD_JOINS}
     WHERE p.featured = 1
     ORDER BY p.stock DESC, p.id ASC
     LIMIT ?`,
    [locale, locale, limit],
  );
}

export async function getProduct(locale: Locale, slug: string): Promise<ProductDetail | null> {
  return first<ProductDetail>(
    `SELECT ${CARD_COLUMNS}, i.description, p.category_id, p.brand_id, p.created_at AS updated_at
     ${CARD_JOINS}
     WHERE p.slug = ?`,
    [locale, locale, slug],
  );
}

export async function getProductById(locale: Locale, id: number): Promise<ProductDetail | null> {
  return first<ProductDetail>(
    `SELECT ${CARD_COLUMNS}, i.description, p.category_id, p.brand_id, p.created_at AS updated_at
     ${CARD_JOINS}
     WHERE p.id = ?`,
    [locale, locale, id],
  );
}

export async function getRelated(
  locale: Locale,
  categoryId: number,
  excludeId: number,
  limit = 4,
): Promise<ProductCard[]> {
  return all<ProductCard>(
    `SELECT ${CARD_COLUMNS} ${CARD_JOINS}
     WHERE p.category_id = ? AND p.id != ?
     ORDER BY p.stock DESC, p.id ASC
     LIMIT ?`,
    [locale, locale, categoryId, excludeId, limit],
  );
}

export async function getProductsByIds(locale: Locale, ids: number[]): Promise<ProductCard[]> {
  if (ids.length === 0) return [];
  return all<ProductCard>(
    `SELECT ${CARD_COLUMNS} ${CARD_JOINS}
     WHERE p.id IN (${ids.map(() => "?").join(",")})`,
    [locale, locale, ...ids],
  );
}

export async function getArticles(locale: Locale, limit = 12): Promise<ArticleCard[]> {
  return all<ArticleCard>(
    `SELECT a.id, a.slug, a.published_at, a.reading_minutes, a.tag, a.author,
            i.title, i.excerpt
     FROM articles a
     JOIN article_i18n i ON i.article_id = a.id AND i.locale = ?
     WHERE a.published = 1
     ORDER BY a.published_at DESC
     LIMIT ?`,
    [locale, limit],
  );
}

export async function getArticle(
  locale: Locale,
  slug: string,
): Promise<(ArticleCard & { body: string; meta_title: string; meta_description: string }) | null> {
  return first<ArticleCard & { body: string; meta_title: string; meta_description: string }>(
    `SELECT a.id, a.slug, a.published_at, a.reading_minutes, a.tag, a.author,
            i.title, i.excerpt, i.body, i.meta_title, i.meta_description
     FROM articles a
     JOIN article_i18n i ON i.article_id = a.id AND i.locale = ?
     WHERE a.slug = ? AND a.published = 1`,
    [locale, slug],
  );
}

export async function getPage(
  locale: Locale,
  slug: string,
): Promise<{ title: string; body: string; meta_title: string; meta_description: string } | null> {
  return first(
    `SELECT title, body, meta_title, meta_description FROM pages WHERE slug = ? AND locale = ?`,
    [slug, locale],
  );
}

export async function getCatalogStats(): Promise<{ products: number; brands: number; categories: number }> {
  const row = await first<{ products: number; brands: number; categories: number }>(
    `SELECT
       (SELECT COUNT(*) FROM products) AS products,
       (SELECT COUNT(*) FROM brands) AS brands,
       (SELECT COUNT(*) FROM categories) AS categories`,
  );
  return {
    products: Number(row?.products ?? 0),
    brands: Number(row?.brands ?? 0),
    categories: Number(row?.categories ?? 0),
  };
}

export async function getSitemapEntries(): Promise<{
  products: string[];
  categories: string[];
  articles: string[];
}> {
  const products = await all<{ slug: string }>(`SELECT slug FROM products ORDER BY id ASC`);
  const categories = await all<{ slug: string }>(`SELECT slug FROM categories ORDER BY sort_order ASC`);
  const articles = await all<{ slug: string }>(
    `SELECT slug FROM articles WHERE published = 1 ORDER BY published_at DESC`,
  );
  return {
    products: products.map((row) => row.slug),
    categories: categories.map((row) => row.slug),
    articles: articles.map((row) => row.slug),
  };
}

export function parseSpecs(raw: string | null | undefined, locale: Locale): Array<{ label: string; value: string }> {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Spec[];
    if (!Array.isArray(parsed)) return [];
    return parsed.map((spec) => ({
      label: (spec[locale] ?? spec.fa ?? "") as string,
      value: String(spec.v ?? ""),
    }));
  } catch {
    return [];
  }
}
