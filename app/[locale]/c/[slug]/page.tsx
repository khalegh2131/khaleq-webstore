import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getBrandsForCategory, getCatalog, getCategory } from "@/lib/store";
import { buildMetadata } from "@/lib/seo";
import { num, toInt } from "@/lib/format";
import { asArray, asBool, asString, withQuery } from "@/lib/url";
import { CatalogFilters } from "@/components/CatalogFilters";
import { ProductRow } from "@/components/ProductRow";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const SORTS = ["default", "price-asc", "price-desc", "newest"] as const;

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  const category = await getCategory(locale, slug);
  if (!category) return {};

  const query = await searchParams;
  const filtered = Boolean(query.brand || query.stock || query.min || query.max || query.page);

  return buildMetadata({
    locale,
    title: category.name,
    description: category.blurb,
    path: `/c/${slug}`,
    noindex: filtered,
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);
  const query = await searchParams;

  const category = await getCategory(locale, slug);
  if (!category) notFound();

  const brands = asArray(query.brand);
  const inStock = asBool(query.stock);
  const min = toInt(asString(query.min)) || undefined;
  const max = toInt(asString(query.max)) || undefined;
  const sortRaw = asString(query.sort);
  const sort = (SORTS as readonly string[]).includes(sortRaw) ? (sortRaw as (typeof SORTS)[number]) : "default";
  const page = Math.max(1, toInt(asString(query.page), 1));

  const [brandOptions, catalog] = await Promise.all([
    getBrandsForCategory(slug),
    getCatalog(locale, {
      categorySlug: slug,
      brands,
      inStock,
      minPrice: min,
      maxPrice: max,
      sort,
      page,
      perPage: 12,
    }),
  ]);

  const base = `/${locale}/c/${slug}`;
  const sortLabels: Record<(typeof SORTS)[number], string> = {
    default: dict.catalog.sortDefault,
    "price-asc": dict.catalog.sortPriceAsc,
    "price-desc": dict.catalog.sortPriceDesc,
    newest: dict.catalog.sortNewest,
  };

  return (
    <div className="wrap">
      <Breadcrumbs
        items={[
          { name: dict.catalog.title, href: `/${locale}/catalog` },
          { name: category.name },
        ]}
        locale={locale}
      />

      <div className="catalog-head">
        <div>
          <h1>{category.name}</h1>
          <p>{category.blurb}</p>
        </div>
        <span className="catalog-total">
          {num(catalog.total)} {dict.catalog.count}
        </span>
      </div>

      <div className="catalog-layout">
        <CatalogFilters
          locale={locale}
          action={base}
          brands={brandOptions}
          selected={{ brands, inStock, min, max }}
          sort={sort === "default" ? undefined : sort}
        />

        <div>
          <div className="sortbar">
            <span>
              {dict.catalog.showing} {num(catalog.items.length)} / {num(catalog.total)}
            </span>
            <div className="sortbar-links">
              {SORTS.map((option) => (
                <Link
                  key={option}
                  href={withQuery(base, query, { sort: option === "default" ? undefined : option, page: undefined })}
                  className={sort === option ? "is-active" : ""}
                >
                  {sortLabels[option]}
                </Link>
              ))}
            </div>
          </div>

          {catalog.items.length === 0 ? (
            <div className="empty-state">
              <h2>{dict.catalog.empty}</h2>
              <p>{dict.catalog.emptyLead}</p>
              <p style={{ marginTop: 16 }}>
                <Link href={`/${locale}/quote`} className="link-more">
                  {dict.product.askPrice}
                </Link>
              </p>
            </div>
          ) : (
            <div className="rows">
              {catalog.items.map((product) => (
                <ProductRow key={product.id} product={product} locale={locale} />
              ))}
            </div>
          )}

          {catalog.pages > 1 ? (
            <nav className="pagination" aria-label="Pagination">
              {page > 1 ? (
                <Link href={withQuery(base, query, { page: page - 1 })}>‹</Link>
              ) : (
                <span className="is-disabled">‹</span>
              )}
              {Array.from({ length: catalog.pages }).map((_, index) => {
                const number = index + 1;
                return (
                  <Link
                    key={number}
                    href={withQuery(base, query, { page: number })}
                    className={number === page ? "is-active" : ""}
                  >
                    {number}
                  </Link>
                );
              })}
              {page < catalog.pages ? (
                <Link href={withQuery(base, query, { page: page + 1 })}>›</Link>
              ) : (
                <span className="is-disabled">›</span>
              )}
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}
