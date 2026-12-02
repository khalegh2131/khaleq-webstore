import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { money } from "@/lib/format";
import { parseSpecs, type ProductCard as ProductCardType } from "@/lib/store";
import { PartDrawing } from "./PartDrawing";
import { AddToCartForm } from "./AddToCartForm";

export function ProductRow({
  product,
  locale,
}: {
  product: ProductCardType;
  locale: Locale;
}) {
  const dict = t(locale);
  const specs = parseSpecs(product.specs_json, locale).slice(0, 3);
  const href = `/${locale}/p/${product.slug}`;

  return (
    <article className="prow">
      <Link href={href} className="prow-media" aria-label={product.name}>
        <PartDrawing kind={product.drawing} className="drawing" />
      </Link>
      <div className="prow-main">
        <span className="sku mono">{product.sku}</span>
        <h3 className="prow-name">
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className="prow-summary">{product.summary}</p>
        {specs.length > 0 ? (
          <ul className="chips">
            {specs.map((spec) => (
              <li key={spec.label}>
                <span>{spec.label}</span>
                <b className="mono">{spec.value}</b>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="prow-side">
        <span className={product.price > 0 ? "price" : "price price-quote"}>
          {money(product.price, locale)}
        </span>
        <p className="prow-stock">
          {product.stock > 0 ? (
            <>
              <span className="dot-ok" />
              {product.stock.toLocaleString("en-US")} {product.unit}
            </>
          ) : (
            <>
              <span className="dot-off" />
              {dict.product.leadTime}: <span className="mono">{product.lead_days}</span> {dict.product.day}
            </>
          )}
        </p>
        <AddToCartForm
          locale={locale}
          productId={product.id}
          moq={product.moq}
          label={dict.product.addToCart}
        />
      </div>
    </article>
  );
}
