import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getArticles } from "@/lib/store";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  const dict = t(locale);
  return buildMetadata({
    locale,
    title: dict.blog.title,
    description: dict.blog.lead,
    path: "/blog",
  });
}

export default async function BlogPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);
  const articles = await getArticles(locale, 24);

  return (
    <div className="wrap">
      <Breadcrumbs items={[{ name: dict.blog.title }]} locale={locale} />
      <div className="page-head" style={{ borderBottom: "0" }}>
        <h1>{dict.blog.title}</h1>
        <p>{dict.blog.lead}</p>
      </div>

      <div className="blog-grid" style={{ borderTop: "1px solid var(--line)", paddingTop: 28 }}>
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
  );
}
