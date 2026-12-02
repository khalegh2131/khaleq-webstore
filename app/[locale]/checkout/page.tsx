import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getCart } from "@/lib/cart";
import { buildMetadata } from "@/lib/seo";
import { money } from "@/lib/format";
import { asString } from "@/lib/url";
import { placeOrderAction } from "@/app/actions";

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
    title: dict.checkout.title,
    description: dict.checkout.lead,
    path: "/checkout",
    noindex: true,
  });
}

export default async function CheckoutPage({ params, searchParams }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);
  const cart = await getCart(locale);
  const query = await searchParams;
  const hasError = asString(query.error) === "1";

  if (cart.items.length === 0) redirect(`/${locale}/cart`);

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{dict.checkout.title}</h1>
        <p>{dict.checkout.lead}</p>
      </div>

      <div className="checkout-grid">
        <form action={placeOrderAction} className="checkout-form">
          <input type="hidden" name="locale" value={locale} />

          {hasError ? <div className="alert">{dict.checkout.required}</div> : null}

          <section className="form-card">
            <h2>{dict.checkout.contact}</h2>
            <div className="form-grid">
              <div className="field span-2">
                <label htmlFor="company">{dict.checkout.company}</label>
                <input id="company" name="company" className="input" autoComplete="organization" />
              </div>
              <div className="field">
                <label htmlFor="customer_name">{dict.checkout.name}</label>
                <input id="customer_name" name="customer_name" className="input" required autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="phone">{dict.checkout.phone}</label>
                <input
                  id="phone"
                  name="phone"
                  className="input mono"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="0912…"
                />
              </div>
              <div className="field span-2">
                <label htmlFor="email">{dict.checkout.email}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="input"
                  autoComplete="email"
                  placeholder="name@company.com"
                />
              </div>
            </div>
          </section>

          <section className="form-card">
            <h2>{dict.checkout.addressSection}</h2>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="city">{dict.checkout.city}</label>
                <input id="city" name="city" className="input" required autoComplete="address-level2" />
              </div>
              <div className="field">
                <label htmlFor="postal">{dict.checkout.postal}</label>
                <input id="postal" name="postal" className="input mono" inputMode="numeric" autoComplete="postal-code" />
              </div>
              <div className="field span-2">
                <label htmlFor="address">{dict.checkout.address}</label>
                <textarea id="address" name="address" className="textarea" required autoComplete="street-address" />
              </div>
              <div className="field span-2">
                <label htmlFor="note">{dict.checkout.note}</label>
                <textarea id="note" name="note" className="textarea" style={{ minHeight: 90 }} />
              </div>
            </div>
          </section>

          <button type="submit" className="btn btn-primary">
            {dict.checkout.submit}
          </button>
        </form>

        <aside className="summary-card">
          <h2>{dict.checkout.summary}</h2>

          <ul className="summary-items">
            {cart.items.map((item) => (
              <li key={item.product.id}>
                <span>
                  {item.qty} × {item.product.name}
                </span>
                <span className="mono">{money(item.lineTotal, locale)}</span>
              </li>
            ))}
          </ul>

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

          <div className="summary-row" style={{ marginTop: 12 }}>
            <span>{dict.checkout.payment}</span>
            <span style={{ fontFamily: "inherit" }}>{dict.checkout.paymentValue}</span>
          </div>

          <p className="summary-note">{dict.checkout.paymentNote}</p>
          <p className="summary-note">
            <Link href={`/${locale}/cart`} className="link-more">
              {dict.cart.title}
            </Link>
          </p>
        </aside>
      </div>
    </div>
  );
}
