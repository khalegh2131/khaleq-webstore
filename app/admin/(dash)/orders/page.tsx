import { getRecentOrders } from "@/lib/orders";
import { money, num } from "@/lib/format";
import { statusLabel } from "@/lib/status";
import { setOrderStatusAction } from "@/app/actions";

export const dynamic = "force-dynamic";

const STATUSES = ["pending", "confirmed", "shipped", "cancelled"];

export default async function AdminOrdersPage() {
  const orders = await getRecentOrders(100);

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>سفارش‌ها</h1>
          <p>{num(orders.length)} سفارش ثبت‌شده</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <h2>سفارشی ثبت نشده است</h2>
          <p>پس از ثبت سفارش در فروشگاه، اینجا قابل مدیریت است.</p>
        </div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>شماره</th>
              <th>مشتری</th>
              <th>شرکت</th>
              <th>تلفن</th>
              <th>مبلغ</th>
              <th>تاریخ</th>
              <th>وضعیت</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="mono">{order.number}</td>
                <td>{order.customer_name}</td>
                <td>{order.company || "—"}</td>
                <td className="mono">{order.phone}</td>
                <td className="mono">{money(order.total, "fa")}</td>
                <td className="mono">{order.created_at.slice(0, 10)}</td>
                <td>
                  <form action={setOrderStatusAction} style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <input type="hidden" name="id" value={order.id} />
                    <select name="status" defaultValue={order.status} className="select" style={{ minHeight: 30, padding: "4px 8px", fontSize: 11 }}>
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {statusLabel(status, "fa")}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      style={{ border: "1px solid var(--line-2)", background: "#fff", fontSize: 10, padding: "4px 8px", cursor: "pointer" }}
                    >
                      ثبت
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
