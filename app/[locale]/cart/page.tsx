import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getCart } from "@/lib/cart";
import { buildMetadata } from "@/lib/seo";
import { money, num } from "@/lib/format";
import { asString } from "@/lib/url";
import { PartDrawing } from "@/components/PartDrawing";
import { removeFromCartAction, updateCartAction } from "@/app/actions";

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
    title: dict.cart.title,
    description: dict.cart.title,
    path: "/cart",
    noindex: true,
  });
}

export default async function CartPage({ params, searchParams }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);
  const cart = await getCart(locale);
  const query = await searchParams;
  const added = asString(query.added);

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{dict.cart.title}</h1>
        <p>{dict.cart.note}</p>
      </div>

      {added ? (
        <div className="alert alert-ok" style={{ marginTop: 20 }}>
          {dict.product.added}
        </div>
      ) : null}

      {cart.items.length === 0 ? (
        <div className="empty-state" style={{ marginBlock: "32px 64px" }}>
          <h2>{dict.cart.empty}</h2>
          <p>{dict.cart.emptyLead}</p>
          <p style={{ marginTop: 20 }}>
            <Link href={`/${locale}/catalog`} className="btn btn-primary">
              {dict.cart.browse}
            </Link>
          </p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cart.items.map((item) => (
              <div className="cart-row" key={item.product.id}>
                <Link href={`/${locale}/p/${item.product.slug}`} className="cart-thumb">
                  <PartDrawing kind={item.product.drawing} className="drawing" />
                </Link>

                <div>
                  <span className="cart-sku">{item.product.sku}</span>
                  <div className="cart-name">
                    <Link href={`/${locale}/p/${item.product.slug}`}>{item.product.name}</Link>
                  </div>
                  <span className="cart-sku">{item.product.brand}</span>
                </div>

                <div className="cart-qty">
                  <form action={updateCartAction}>
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="id" value={item.product.id} />
                    <input
                      type="number"
                      name="qty"
                      min={0}
                      defaultValue={item.qty}
                      aria-label={dict.cart.qty}
                      className="mono"
                    />
                    <button type="submit">{dict.catalog.apply}</button>
                  </form>
                </div>

                <div className="cart-line-total">{money(item.lineTotal, locale)}</div>

                <div className="cart-remove">
                  <form action={removeFromCartAction}>
                    <input type="hidden" name="locale" value={locale} />
                    <input type="hidden" name="id" value={item.product.id} />
                    <button type="submit">{dict.cart.remove}</button>
                  </form>
                </div>
              </div>
            ))}
          </div>

          <aside className="summary-card">
            <h2>{dict.checkout.summary}</h2>
            <div className="summary-row">
              <span>{dict.cart.subtotal}</span>
              <span>{money(cart.subtotal, locale)}</span>
            </div>
            <div className="summary-row">
              <span>{dict.cart.shipping}</span>
              <span>{cart.shipping === 0 ? dict.cart.freeShipping : money(cart.shipping, locale)}</span>
            </div>
            <div className="summary-row">
              <span>{dict.cart.tax}</span>
              <span>{money(cart.tax, locale)}</span>
            </div>
            <div className="summary-total">
              <span>{dict.cart.grandTotal}</span>
              <span>{money(cart.total, locale)}</span>
            </div>

            {cart.hasQuoteOnly ? <p className="summary-note">{dict.cart.note}</p> : null}

            <p style={{ marginTop: 16 }}>
              <Link href={`/${locale}/checkout`} className="btn btn-primary btn-block">
                {dict.cart.checkout}
              </Link>
            </p>
            <p style={{ marginTop: 8 }}>
              <Link href={`/${locale}/catalog`} className="link-more">
                {dict.cart.continue}
              </Link>
            </p>
            <p className="summary-note">
              {dict.cart.qty}: <span className="mono">{num(cart.count)}</span>
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
