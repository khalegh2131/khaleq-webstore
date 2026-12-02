import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { parseSpecs, getProduct, getRelated } from "@/lib/store";
import { breadcrumbJsonLd, buildMetadata, productJsonLd, siteBase } from "@/lib/seo";
import { money, num } from "@/lib/format";
import { PartDrawing } from "@/components/PartDrawing";
import { AddToCartForm } from "@/components/AddToCartForm";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DownloadIcon } from "@/components/Icons";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  const product = await getProduct(locale, slug);
  if (!product) return {};

  return buildMetadata({
    locale,
    title: `${product.name} — ${product.sku}`,
    description: product.summary || product.name,
    path: `/p/${slug}`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);

  const product = await getProduct(locale, slug);
  if (!product) notFound();

  const specs = parseSpecs(product.specs_json, locale);
  const related = await getRelated(locale, product.category_id, product.id, 4);
  const base = await siteBase();
  const url = `${base}/${locale}/p/${product.slug}`;
  const description = product.description || product.summary;
  const paragraphs = description.split(/\n{2,}/).filter(Boolean);

  const breadcrumbs = breadcrumbJsonLd([
    { name: dict.common.home, url: `${base}/${locale}` },
    { name: dict.catalog.title, url: `${base}/${locale}/catalog` },
    { name: product.category_name, url: `${base}/${locale}/c/${product.category_slug}` },
    { name: product.name, url },
  ]);

  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            productJsonLd({
              name: product.name,
              sku: product.sku,
              description: product.summary,
              brand: product.brand,
              price: product.price,
              inStock: product.stock > 0,
              url,
            }),
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />

      <Breadcrumbs
        items={[
          { name: dict.catalog.title, href: `/${locale}/catalog` },
          { name: product.category_name, href: `/${locale}/c/${product.category_slug}` },
          { name: product.name },
        ]}
        locale={locale}
      />

      <div className="product">
        <div className="product-grid2">
          <div>
            <div className="gallery-main">
              <PartDrawing kind={product.drawing} className="drawing" />
            </div>
            <div className="gallery-foot">
              <span>{product.sku}</span>
              <span>{product.brand ?? "—"}</span>
              <span>
                {dict.product.pack}: {product.pack_size} {product.unit}
              </span>
            </div>

            {specs.length > 0 ? (
              <div className="product-section">
                <h2>{dict.product.specs}</h2>
                <table className="spec-table">
                  <tbody>
                    {specs.map((spec) => (
                      <tr key={spec.label}>
                        <th scope="row">{spec.label}</th>
                        <td className="mono">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            <div className="product-section">
              <h2>{dict.product.description}</h2>
              <div className="prose">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="buybox">
            <span className="sku mono">{product.sku}</span>
            <h1>{product.name}</h1>
            <p className="lead">{product.summary}</p>

            <div className="buy-meta">
              {product.brand ? <span>{product.brand}</span> : null}
              <span>{product.category_name}</span>
              <span>
                {dict.product.moq}: {product.moq}
              </span>
            </div>

            <div className="price-block">
              <div>
                <span className="big">
                  {product.price > 0 ? money(product.price, locale) : dict.product.priceOnRequest}
                  {product.price > 0 ? <small>/ {product.unit}</small> : null}
                </span>
              </div>
              <span className="stock-line">
                {product.stock > 0 ? (
                  <>
                    <i className="dot-ok" />
                    {dict.product.inStock} — <span className="mono">{num(product.stock)}</span> {product.unit}
                  </>
                ) : (
                  <>
                    <i className="dot-off" />
                    {dict.product.leadTime}: <span className="mono">{product.lead_days}</span> {dict.product.day}
                  </>
                )}
              </span>
            </div>

            <div className="buy-actions">
              <AddToCartForm
                locale={locale}
                productId={product.id}
                moq={product.moq}
                label={product.price > 0 ? dict.product.addToCart : dict.product.askPrice}
              />
              <Link href={`/${locale}/quote?items=${encodeURIComponent(product.sku)}`} className="btn btn-ghost">
                {dict.product.askPrice}
              </Link>
            </div>

            <p className="quote-note">{dict.product.wholesale}</p>

            <table className="meta-table">
              <tbody>
                <tr>
                  <td>{dict.product.moq}</td>
                  <td className="mono">
                    {product.moq} {product.unit}
                  </td>
                </tr>
                <tr>
                  <td>{dict.product.pack}</td>
                  <td className="mono">
                    {product.pack_size} {product.unit}
                  </td>
                </tr>
                <tr>
                  <td>{dict.product.dispatch}</td>
                  <td className="mono">
                    {product.stock > 0 ? `24 h` : `${product.lead_days} ${dict.product.day}`}
                  </td>
                </tr>
                <tr>
                  <td>{dict.product.brand}</td>
                  <td>{product.brand ?? "—"}</td>
                </tr>
              </tbody>
            </table>

            <div className="product-section">
              <h2>{dict.product.documents}</h2>
              <div className="doc-list">
                <Link href={`/${locale}/quote?items=${encodeURIComponent(product.sku)}`}>
                  <DownloadIcon size={14} />
                  {dict.product.datasheet}
                </Link>
                <span className="quote-note">{dict.product.cadNote}</span>
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <div className="product-section">
            <h2>{dict.product.related}</h2>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} locale={locale} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
