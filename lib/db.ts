import { getCloudflareContext } from "@opennextjs/cloudflare";
import { SCHEMA_SQL, SCHEMA_VERSION } from "./schema";
import { seedDatabase } from "./seed";

export type D1Result<T> = { results: T[] };

export type D1Statement = {
  bind: (...values: unknown[]) => D1Statement;
  all: <T = Record<string, unknown>>() => Promise<D1Result<T>>;
  first: <T = Record<string, unknown>>() => Promise<T | null>;
  run: () => Promise<unknown>;
};

export type D1 = {
  prepare: (query: string) => D1Statement;
  exec: (query: string) => Promise<unknown>;
  batch: (statements: D1Statement[]) => Promise<unknown>;
};

type Env = { DB?: D1; FILES?: unknown };

let ready: Promise<void> | null = null;

async function binding(): Promise<D1> {
  const { env } = (await getCloudflareContext({ async: true })) as unknown as { env: Env };
  if (!env?.DB) {
    throw new Error(
      "D1 binding DB is not available. Check freebuff.wrangler.jsonc / wrangler configuration.",
    );
  }
  return env.DB;
}

async function bootstrap(db: D1): Promise<void> {
  const statements = SCHEMA_SQL.split(";\n")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  for (const statement of statements) {
    await db.prepare(`${statement};`).run();
  }

  const count = await db
    .prepare("SELECT COUNT(*) AS total FROM products")
    .first<{ total: number }>();
  if (!count || Number(count.total) === 0) {
    await seedDatabase(db);
  }

  await db
    .prepare("INSERT OR REPLACE INTO meta (key, value) VALUES ('schema_version', ?)")
    .bind(SCHEMA_VERSION)
    .run();
}

export async function getDb(): Promise<D1> {
  const db = await binding();
  if (!ready) {
    ready = bootstrap(db).catch((error) => {
      ready = null;
      throw error;
    });
  }
  await ready;
  return db;
}

export async function all<T>(query: string, params: unknown[] = []): Promise<T[]> {
  const db = await getDb();
  const statement = db.prepare(query);
  const result = await (params.length ? statement.bind(...params) : statement).all<T>();
  return result.results ?? [];
}

export async function first<T>(query: string, params: unknown[] = []): Promise<T | null> {
  const db = await getDb();
  const statement = db.prepare(query);
  return (params.length ? statement.bind(...params) : statement).first<T>();
}

export async function run(query: string, params: unknown[] = []): Promise<void> {
  const db = await getDb();
  const statement = db.prepare(query);
  await (params.length ? statement.bind(...params) : statement).run();
}

export async function runBatch(entries: Array<{ query: string; params: unknown[] }>): Promise<void> {
  if (entries.length === 0) return;
  const db = await getDb();
  const chunkSize = 40;
  for (let index = 0; index < entries.length; index += chunkSize) {
    const chunk = entries.slice(index, index + chunkSize);
    const statements = chunk.map((entry) =>
      db.prepare(entry.query).bind(...entry.params),
    );
    await db.batch(statements);
  }
}
