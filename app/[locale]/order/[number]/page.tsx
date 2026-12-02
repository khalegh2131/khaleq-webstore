import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/i18n";
import { getOrder, getOrderItems } from "@/lib/orders";
import { buildMetadata } from "@/lib/seo";
import { formatDate, money } from "@/lib/format";
import { statusLabel } from "@/lib/status";

type Props = { params: Promise<{ locale: string; number: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, number } = await params;
  const locale = isLocale(raw) ? raw : "fa";
  return buildMetadata({
    locale,
    title: `${t(locale).checkout.orderNo} ${number}`,
    description: t(locale).checkout.successLead,
    path: `/order/${number}`,
    noindex: true,
  });
}

export default async function OrderPage({ params }: Props) {
  const { locale: raw, number } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = t(locale);

  const order = await getOrder(decodeURIComponent(number));
  if (!order) notFound();
  const items = await getOrderItems(order.id);

  return (
    <div className="wrap">
      <div style={{ paddingBlock: "28px 64px", maxWidth: 860 }}>
        <div className="order-banner">
          <h1>{dict.checkout.success}</h1>
          <p>{dict.checkout.successLead}</p>
          <span className="order-number">{order.number}</span>
        </div>

        <div className="form-card">
          <h2>{dict.checkout.summary}</h2>
          <table className="spec-table">
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <th scope="row">
                    <span className="mono">{item.sku}</span>
                    <br />
                    {item.name}
                  </th>
                  <td className="mono">
                    {item.quantity} × {money(item.unit_price, locale)} = {money(item.line_total, locale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 18, border: "1px solid var(--line)" }}>
            <div className="summary-row" style={{ padding: "8px 14px" }}>
              <span>{dict.cart.subtotal}</span>
              <span>{money(order.subtotal, locale)}</span>
            </div>
            <div className="summary-row" style={{ padding: "8px 14px" }}>
              <span>{dict.cart.shipping}</span>
              <span>{order.shipping === 0 ? dict.cart.freeShipping : money(order.shipping, locale)}</span>
            </div>
            <div className="summary-row" style={{ padding: "8px 14px" }}>
              <span>{dict.cart.tax}</span>
              <span>{money(order.tax, locale)}</span>
            </div>
            <div className="summary-total" style={{ padding: "12px 14px" }}>
              <span>{dict.cart.grandTotal}</span>
              <span>{money(order.total, locale)}</span>
            </div>
          </div>
        </div>

        <div className="form-card" style={{ marginTop: 18 }}>
          <h2>{dict.checkout.contact}</h2>
          <table className="spec-table">
            <tbody>
              <tr>
                <th scope="row">{dict.checkout.name}</th>
                <td>{order.customer_name}</td>
              </tr>
              {order.company ? (
                <tr>
                  <th scope="row">{dict.checkout.company}</th>
                  <td>{order.company}</td>
                </tr>
              ) : null}
              <tr>
                <th scope="row">{dict.checkout.phone}</th>
                <td className="mono">{order.phone}</td>
              </tr>
              {order.email ? (
                <tr>
                  <th scope="row">{dict.checkout.email}</th>
                  <td className="mono">{order.email}</td>
                </tr>
              ) : null}
              <tr>
                <th scope="row">{dict.checkout.addressSection}</th>
                <td>
                  {order.city}
                  {order.address ? ` — ${order.address}` : ""}
                  {order.postal ? ` (${order.postal})` : ""}
                </td>
              </tr>
              <tr>
                <th scope="row">{dict.admin.status}</th>
                <td>{statusLabel(order.status, locale)}</td>
              </tr>
              <tr>
                <th scope="row">{dict.checkout.orderNo}</th>
                <td className="mono">{formatDate(order.created_at)}</td>
              </tr>
            </tbody>
          </table>

          <div className="bank-box">{dict.checkout.paymentNote}</div>
        </div>

        <p style={{ marginTop: 22 }}>
          <Link href={`/${locale}/catalog`} className="btn btn-ghost">
            {dict.checkout.backHome}
          </Link>
        </p>
      </div>
    </div>
  );
}
