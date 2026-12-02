import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getCatalog } from "@/lib/store";
import { buildMetadata } from "@/lib/seo";
import { num } from "@/lib/format";
import { asString } from "@/lib/url";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchIcon } from "@/components/Icons";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  const dict = t(locale);
  return buildMetadata({
    locale,
    title: dict.searchLabel,
    description: dict.searchPlaceholder,
    path: "/search",
    noindex: true,
  });
}

export default async function SearchPage({ params, searchParams }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);
  const query = await searchParams;
  const term = asString(query.q).trim();

  const results = term
    ? await getCatalog(locale, { q: term, perPage: 24 })
    : { items: [], total: 0, pages: 1, page: 1 };

  return (
    <div className="wrap">
      <Breadcrumbs items={[{ name: dict.searchLabel }]} locale={locale} />

      <div className="catalog-head">
        <div>
          <h1>{dict.searchLabel}</h1>
          <p>
            {term ? (
              <>
                <span className="mono">&quot;{term}&quot;</span> — {num(results.total)} {dict.catalog.count}
              </>
            ) : (
              dict.searchPlaceholder
            )}
          </p>
        </div>
      </div>

      <form className="search" style={{ marginTop: 20, maxWidth: 560 }} action={`/${locale}/search`}>
        <input type="search" name="q" defaultValue={term} placeholder={dict.searchPlaceholder} />
        <button type="submit" aria-label={dict.searchCta}>
          <SearchIcon size={17} />
        </button>
      </form>

      <div style={{ paddingBlock: "32px 64px" }}>
        {results.items.length === 0 ? (
          <div className="empty-state">
            <h2>{term ? dict.catalog.empty : dict.searchLabel}</h2>
            <p>{dict.catalog.emptyLead}</p>
            <p style={{ marginTop: 18 }}>
              <Link href={`/${locale}/catalog`} className="link-more">
                {dict.catalog.all}
              </Link>
            </p>
          </div>
        ) : (
          <div className="product-grid">
            {results.items.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
