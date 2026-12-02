import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import { money } from "@/lib/format";
import type { ProductCard as ProductCardType } from "@/lib/store";
import { PartDrawing } from "./PartDrawing";

export function ProductCard({
  product,
  locale,
}: {
  product: ProductCardType;
  locale: Locale;
}) {
  const dict = t(locale);
  const href = `/${locale}/p/${product.slug}`;

  return (
    <article className="pcard">
      <Link href={href} className="pcard-media" aria-label={product.name}>
        <PartDrawing kind={product.drawing} className="drawing" />
        <span className={product.stock > 0 ? "tag tag-stock" : "tag tag-out"}>
          {product.stock > 0 ? dict.product.inStock : dict.product.outOfStock}
        </span>
      </Link>
      <div className="pcard-body">
        <span className="sku mono">{product.sku}</span>
        <h3 className="pcard-name">
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className="pcard-summary">{product.summary}</p>
        <p className="pcard-brand mono">
          {product.brand ?? "—"}
          <span className="sep" />
          {product.category_name}
        </p>
        <div className="pcard-foot">
          <span className={product.price > 0 ? "price" : "price price-quote"}>
            {money(product.price, locale)}
          </span>
          <span className="pcard-moq">
            {dict.product.moq}: <span className="mono">{product.moq}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
