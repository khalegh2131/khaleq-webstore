import { getQuotes } from "@/lib/orders";
import { num } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminQuotesPage() {
  const quotes = await getQuotes(100);

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>استعلام‌ها</h1>
          <p>{num(quotes.length)} درخواست قیمت</p>
        </div>
      </div>

      {quotes.length === 0 ? (
        <div className="empty-state">
          <h2>استعلامی ثبت نشده است</h2>
          <p>درخواست‌های صفحه استعلام قیمت اینجا نمایش داده می‌شوند.</p>
        </div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>شماره</th>
              <th>نام</th>
              <th>شرکت</th>
              <th>تماس</th>
              <th>اقلام</th>
              <th>تاریخ</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((quote) => (
              <tr key={quote.id}>
                <td className="mono">{quote.number}</td>
                <td>{quote.name}</td>
                <td>{quote.company || "—"}</td>
                <td className="mono">
                  {quote.phone}
                  {quote.email ? <div style={{ fontSize: 10 }}>{quote.email}</div> : null}
                </td>
                <td style={{ whiteSpace: "pre-line", maxWidth: 320 }}>{quote.items}</td>
                <td className="mono">{quote.created_at.slice(0, 10)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
