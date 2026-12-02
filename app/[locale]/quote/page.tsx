import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { asString } from "@/lib/url";
import { quoteAction } from "@/app/actions";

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
    title: dict.quote.title,
    description: dict.quote.lead,
    path: "/quote",
  });
}

export default async function QuotePage({ params, searchParams }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);
  const query = await searchParams;
  const reference = asString(query.ref);
  const prefilled = asString(query.items);
  const hasError = asString(query.error) === "1";

  return (
    <div className="wrap">
      <div className="page-head">
        <h1>{dict.quote.title}</h1>
        <p>{dict.quote.lead}</p>
      </div>

      <div style={{ paddingBlock: "28px 64px", maxWidth: 720 }}>
        {reference ? (
          <div className="order-banner">
            <h1>{dict.quote.success}</h1>
            <p>{dict.quote.successLead}</p>
            <span className="order-number">{reference}</span>
          </div>
        ) : null}

        {hasError ? <div className="alert">{dict.checkout.required}</div> : null}

        <form action={quoteAction} className="form-card checkout-form">
          <input type="hidden" name="locale" value={locale} />

          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">{dict.quote.name}</label>
              <input id="name" name="name" className="input" required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="company">{dict.quote.company}</label>
              <input id="company" name="company" className="input" autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="phone">{dict.quote.phone}</label>
              <input id="phone" name="phone" className="input mono" required inputMode="tel" autoComplete="tel" />
            </div>
            <div className="field">
              <label htmlFor="email">{dict.quote.email}</label>
              <input id="email" name="email" type="email" className="input" autoComplete="email" />
            </div>
            <div className="field span-2">
              <label htmlFor="items">{dict.quote.items}</label>
              <textarea
                id="items"
                name="items"
                className="textarea"
                required
                defaultValue={prefilled}
                placeholder="SKF-6205-2RS1 × 50"
              />
            </div>
            <div className="field span-2">
              <label htmlFor="message">{dict.quote.message}</label>
              <textarea id="message" name="message" className="textarea" style={{ minHeight: 90 }} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">
            {dict.quote.submit}
          </button>
        </form>

        <p style={{ marginTop: 20 }}>
          <Link href={`/${locale}/catalog`} className="link-more">
            {dict.product.backToCatalog}
          </Link>
        </p>
      </div>
    </div>
  );
}
