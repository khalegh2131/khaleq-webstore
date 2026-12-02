import Link from "next/link";
import { getDashboardCounts, getRecentOrders } from "@/lib/orders";
import { money, num } from "@/lib/format";
import { statusLabel } from "@/lib/status";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [counts, orders] = await Promise.all([getDashboardCounts(), getRecentOrders(8)]);

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>داشبورد</h1>
          <p>نمای کلی کاتالوگ، سفارش‌ها و استعلام‌های فروشگاه</p>
        </div>
      </div>

      <div className="stat-cards">
        <div className="stat-card">
          <span>محصولات</span>
          <b>{num(counts.products)}</b>
        </div>
        <div className="stat-card">
          <span>سفارش‌ها</span>
          <b>{num(counts.orders)}</b>
        </div>
        <div className="stat-card">
          <span>استعلام‌ها</span>
          <b>{num(counts.quotes)}</b>
        </div>
        <div className="stat-card">
          <span>ارزش سفارش‌ها (تومان)</span>
          <b>{num(counts.revenue)}</b>
        </div>
      </div>

      {counts.lowStock > 0 ? (
        <div className="alert">
          {num(counts.lowStock)} کالا موجودی صفر دارد. برای تأمین مجدد به فهرست محصولات مراجعه کنید.
        </div>
      ) : null}

      <div className="admin-head" style={{ marginTop: 10 }}>
        <div>
          <h1 style={{ fontSize: 15 }}>آخرین سفارش‌ها</h1>
        </div>
        <Link href="/admin/orders" className="link-more">
          همه سفارش‌ها
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <h2>سفارشی ثبت نشده است</h2>
          <p>اولین سفارش از فروشگاه ثبت شود، اینجا نمایش داده می‌شود.</p>
        </div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>شماره</th>
              <th>مشتری</th>
              <th>شهر</th>
              <th>مبلغ</th>
              <th>وضعیت</th>
              <th>تاریخ</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="mono">{order.number}</td>
                <td>{order.customer_name}</td>
                <td>{order.city}</td>
                <td className="mono">{money(order.total, "fa")}</td>
                <td>{statusLabel(order.status, "fa")}</td>
                <td className="mono">{order.created_at.slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
