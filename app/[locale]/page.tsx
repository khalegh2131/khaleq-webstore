import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getArticles, getCatalogStats, getCategories, getFeatured } from "@/lib/store";
import { buildMetadata, organisationJsonLd, siteBase } from "@/lib/seo";
import { formatDate, num } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import { PartDrawing } from "@/components/PartDrawing";
import { ArrowIcon, SearchIcon } from "@/components/Icons";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  const dict = t(locale);
  return buildMetadata({
    locale,
    title: `${dict.brand} | ${dict.tagline}`,
    absolute: true,
    description: dict.home.lead,
    path: "",
  });
}

export default async function HomePage({ params }: Params) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);

  const [categories, featured, articles, stats, base] = await Promise.all([
    getCategories(locale),
    getFeatured(locale, 8),
    getArticles(locale, 3),
    getCatalogStats(),
    siteBase(),
  ]);

  const heroProduct = featured[0];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd(base)) }}
      />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{dict.home.eyebrow}</p>
            <h1 className="hero-title">{dict.home.title}</h1>
            <p className="hero-lead">{dict.home.lead}</p>

            <form className="hero-search" action={`/${locale}/search`} role="search">
              <label className="sr-only" htmlFor="hero-search">
                {dict.searchLabel}
              </label>
              <input
                id="hero-search"
                type="search"
                name="q"
                placeholder={dict.searchPlaceholder}
                autoComplete="off"
              />
              <button type="submit">
                <SearchIcon size={16} />
                {dict.searchCta}
              </button>
            </form>

            <div className="hero-stats">
              <div>
                <b>{num(stats.products)}</b>
                <span>{dict.home.stats[0].label}</span>
              </div>
              <div>
                <b>{num(stats.brands)}</b>
                <span>{dict.home.stats[1].label}</span>
              </div>
              <div>
                <b>{dict.home.stats[2].value}</b>
                <span>{dict.home.stats[2].label}</span>
              </div>
              <div>
                <b>{dict.home.stats[3].value}</b>
                <span>{dict.home.stats[3].label}</span>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <img
              src="/images/hero.jpg"
              alt={
                locale === "fa"
                  ? "قطعات صنعتی ماشین‌کاری‌شده روی میز کار"
                  : "Machined industrial parts on a workbench"
              }
              width={1392}
              height={752}
            />
            {heroProduct ? (
              <Link href={`/${locale}/p/${heroProduct.slug}`} className="hero-card">
                <span>{dict.product.inStock}</span>
                <b>{heroProduct.name}</b>
                <small>
                  {heroProduct.sku} / {num(heroProduct.stock)} {dict.product.unit}
                </small>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 className="section-title">{dict.home.categoriesTitle}</h2>
              <p className="section-lead">{dict.home.categoriesLead}</p>
            </div>
            <Link href={`/${locale}/catalog`} className="link-more">
              {dict.catalog.all}
              <ArrowIcon className="icon-arrow" size={14} />
            </Link>
          </div>

          <div className="cat-grid">
            {categories.map((category) => (
              <Link key={category.slug} href={`/${locale}/c/${category.slug}`} className="cat-card">
                <PartDrawing kind={category.drawing} className="cat-drawing" />
                <h3>{category.name}</h3>
                <p>{category.blurb}</p>
                <span className="cat-count">
                  {num(category.total)} {dict.catalog.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 className="section-title">{dict.home.featuredTitle}</h2>
              <p className="section-lead">{dict.home.featuredLead}</p>
            </div>
            <Link href={`/${locale}/catalog`} className="link-more">
              {dict.home.viewAll}
              <ArrowIcon className="icon-arrow" size={14} />
            </Link>
          </div>

          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="assurance">
            {dict.home.assurance.map((item, index) => (
              <div key={item.title}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap industry-band">
          <img
            src="/images/floor.jpg"
            alt={locale === "fa" ? "سالن تولید صنعتی" : "Industrial production floor"}
            width={1568}
            height={672}
            loading="lazy"
          />
          <div>
            <h2 className="section-title">{dict.home.industriesTitle}</h2>
            <p className="section-lead">{dict.home.industriesLead}</p>
            <ul className="industry-list">
              {dict.home.industries.map((industry, index) => (
                <li key={industry}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 className="section-title">{dict.home.articlesTitle}</h2>
              <p className="section-lead">{dict.home.articlesLead}</p>
            </div>
            <Link href={`/${locale}/blog`} className="link-more">
              {dict.home.allArticles}
              <ArrowIcon className="icon-arrow" size={14} />
            </Link>
          </div>

          <div className="article-grid">
            {articles.map((article) => (
              <Link key={article.id} href={`/${locale}/blog/${article.slug}`} className="acard">
                <span className="acard-meta">
                  <span>{formatDate(article.published_at)}</span>
                  <span className="sep" />
                  <span>
                    {article.reading_minutes} {dict.blog.minRead}
                  </span>
                </span>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="read">{dict.blog.readMore}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="rfq">
        <div className="wrap rfq-grid">
          <div>
            <h2>{dict.home.rfqTitle}</h2>
            <p>{dict.home.rfqLead}</p>
            <ul className="rfq-points">
              {dict.home.rfqPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div className="rfq-actions">
            <Link href={`/${locale}/quote`} className="btn btn-primary">
              {dict.home.rfqCta}
              <ArrowIcon className="icon-arrow" size={14} />
            </Link>
            <Link href={`/${locale}/contact`} className="btn btn-ghost">
              {dict.nav.contact}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
