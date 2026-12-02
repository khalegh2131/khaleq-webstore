export const SCHEMA_VERSION = "1";

export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS meta (
  key TEXT PRIMARY KEY,
  value TEXT
);

CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  parent_id INTEGER,
  sort_order INTEGER DEFAULT 0,
  drawing TEXT
);

CREATE TABLE IF NOT EXISTS category_i18n (
  category_id INTEGER NOT NULL,
  locale TEXT NOT NULL,
  name TEXT NOT NULL,
  blurb TEXT DEFAULT '',
  meta_title TEXT DEFAULT '',
  meta_description TEXT DEFAULT '',
  PRIMARY KEY (category_id, locale)
);

CREATE TABLE IF NOT EXISTS brands (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  country TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  category_id INTEGER NOT NULL,
  brand_id INTEGER,
  price INTEGER DEFAULT 0,
  stock INTEGER DEFAULT 0,
  lead_days INTEGER DEFAULT 0,
  moq INTEGER DEFAULT 1,
  pack_size INTEGER DEFAULT 1,
  unit TEXT DEFAULT 'pc',
  drawing TEXT DEFAULT 'generic',
  specs_json TEXT DEFAULT '[]',
  featured INTEGER DEFAULT 0,
  created_at TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS product_i18n (
  product_id INTEGER NOT NULL,
  locale TEXT NOT NULL,
  name TEXT NOT NULL,
  summary TEXT DEFAULT '',
  description TEXT DEFAULT '',
  meta_title TEXT DEFAULT '',
  meta_description TEXT DEFAULT '',
  PRIMARY KEY (product_id, locale)
);

CREATE TABLE IF NOT EXISTS articles (
  id INTEGER PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  author TEXT DEFAULT '',
  published_at TEXT DEFAULT '',
  reading_minutes INTEGER DEFAULT 4,
  tag TEXT DEFAULT '',
  published INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS article_i18n (
  article_id INTEGER NOT NULL,
  locale TEXT NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT DEFAULT '',
  body TEXT DEFAULT '',
  meta_title TEXT DEFAULT '',
  meta_description TEXT DEFAULT '',
  PRIMARY KEY (article_id, locale)
);

CREATE TABLE IF NOT EXISTS pages (
  slug TEXT NOT NULL,
  locale TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT DEFAULT '',
  meta_title TEXT DEFAULT '',
  meta_description TEXT DEFAULT '',
  PRIMARY KEY (slug, locale)
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY,
  number TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'pending',
  locale TEXT DEFAULT 'fa',
  customer_name TEXT NOT NULL,
  company TEXT DEFAULT '',
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  city TEXT DEFAULT '',
  address TEXT DEFAULT '',
  postal TEXT DEFAULT '',
  note TEXT DEFAULT '',
  subtotal INTEGER DEFAULT 0,
  shipping INTEGER DEFAULT 0,
  tax INTEGER DEFAULT 0,
  total INTEGER DEFAULT 0,
  created_at TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY,
  order_id INTEGER NOT NULL,
  product_id INTEGER,
  sku TEXT NOT NULL,
  name TEXT NOT NULL,
  unit_price INTEGER DEFAULT 0,
  quantity INTEGER DEFAULT 1,
  line_total INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS quotes (
  id INTEGER PRIMARY KEY,
  number TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'new',
  locale TEXT DEFAULT 'fa',
  name TEXT NOT NULL,
  company TEXT DEFAULT '',
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  items TEXT DEFAULT '',
  message TEXT DEFAULT '',
  created_at TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS newsletter (
  email TEXT PRIMARY KEY,
  locale TEXT DEFAULT 'fa',
  created_at TEXT DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products (category_id);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products (brand_id);
CREATE INDEX IF NOT EXISTS idx_products_price ON products (price);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products (featured);
CREATE INDEX IF NOT EXISTS idx_product_i18n_name ON product_i18n (locale, name);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items (order_id);
CREATE INDEX IF NOT EXISTS idx_articles_published ON articles (published, published_at);
`;

export const ADMIN_COOKIE = "ps_admin";
export const CART_COOKIE = "ps_cart";
