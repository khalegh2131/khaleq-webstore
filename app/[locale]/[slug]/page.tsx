import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getPage } from "@/lib/store";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  const page = await getPage(locale, slug);
  if (!page) return {};

  return buildMetadata({
    locale,
    title: page.title,
    description: page.meta_description || page.title,
    path: `/${slug}`,
  });
}

export default async function StaticPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;

  const page = await getPage(locale, slug);
  if (!page) notFound();

  return (
    <div className="wrap">
      <Breadcrumbs items={[{ name: page.title }]} locale={locale} />
      <article className="static-page">
        <h1>{page.title}</h1>
        <div className="prose">
          {page.body
            .split(/\n{2,}/)
            .filter(Boolean)
            .map((block, index) => (
              <p key={index} style={{ whiteSpace: "pre-line" }}>
                {block}
              </p>
            ))}
        </div>
      </article>
    </div>
  );
}
