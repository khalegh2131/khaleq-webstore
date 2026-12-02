import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getArticle, getArticles } from "@/lib/store";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata, siteBase } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  const article = await getArticle(locale, slug);
  if (!article) return {};

  return buildMetadata({
    locale,
    title: article.title,
    description: article.excerpt,
    path: `/blog/${slug}`,
    type: "article",
  });
}

export default async function ArticlePage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);

  const article = await getArticle(locale, slug);
  if (!article) notFound();

  const others = (await getArticles(locale, 4)).filter((item) => item.slug !== slug).slice(0, 3);
  const base = await siteBase();
  const url = `${base}/${locale}/blog/${slug}`;

  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: article.title,
              description: article.excerpt,
              url,
              published: article.published_at,
              author: article.author,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: dict.common.home, url: `${base}/${locale}` },
              { name: dict.blog.title, url: `${base}/${locale}/blog` },
              { name: article.title, url },
            ]),
          ),
        }}
      />

      <Breadcrumbs
        items={[{ name: dict.blog.title, href: `/${locale}/blog` }, { name: article.title }]}
        locale={locale}
      />

      <article className="article-body">
        <header className="article-head">
          <span className="sku">{article.tag}</span>
          <h1>{article.title}</h1>
          <div className="article-meta">
            <span>
              {dict.blog.publishedOn}: {formatDate(article.published_at)}
            </span>
            <span>
              {article.reading_minutes} {dict.blog.minRead}
            </span>
            <span>{article.author}</span>
          </div>
        </header>

        <div className="prose" style={{ marginTop: 26 }}>
          {article.body
            .split(/\n{2,}/)
            .filter(Boolean)
            .map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
        </div>

        <p style={{ marginTop: 32 }}>
          <Link href={`/${locale}/blog`} className="link-more">
            {dict.blog.backToBlog}
          </Link>
        </p>
      </article>

      {others.length > 0 ? (
        <section style={{ paddingBlock: "0 64px", borderTop: "1px solid var(--line)", paddingTop: 28 }}>
          <h2 className="section-title" style={{ marginBottom: 22 }}>
            {dict.blog.moreTitle}
          </h2>
          <div className="article-grid">
            {others.map((item) => (
              <Link key={item.id} href={`/${locale}/blog/${item.slug}`} className="acard">
                <span className="acard-meta">{formatDate(item.published_at)}</span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <span className="read">{dict.blog.readMore}</span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
