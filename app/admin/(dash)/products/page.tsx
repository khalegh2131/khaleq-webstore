import Link from "next/link";
import { getCatalog } from "@/lib/store";
import { money, num } from "@/lib/format";
import { deleteProductAction } from "@/app/actions";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const catalog = await getCatalog("fa", { perPage: 200, sort: "newest" });

  return (
    <>
      <div className="admin-head">
        <div>
          <h1>محصولات</h1>
          <p>
            {num(catalog.total)} کالا در کاتالوگ — ویرایش مشخصات، قیمت و موجودی
          </p>
        </div>
        <Link href="/admin/products/new" className="btn btn-primary btn-sm">
          محصول جدید
        </Link>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>کد فنی</th>
            <th>نام</th>
            <th>دسته</th>
            <th>قیمت</th>
            <th>موجودی</th>
            <th>اقدام</th>
          </tr>
        </thead>
        <tbody>
          {catalog.items.map((product) => (
            <tr key={product.id}>
              <td className="mono">{product.sku}</td>
              <td>
                <Link href={`/admin/products/${product.id}`}>{product.name}</Link>
              </td>
              <td>{product.category_name}</td>
              <td className="mono">{product.price > 0 ? money(product.price, "fa") : "استعلامی"}</td>
              <td className="mono">{num(product.stock)}</td>
              <td>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <Link href={`/admin/products/${product.id}`}>ویرایش</Link>
                  <form action={deleteProductAction}>
                    <input type="hidden" name="id" value={product.id} />
                    <button
                      type="submit"
                      style={{
                        border: 0,
                        background: "transparent",
                        color: "var(--danger)",
                        cursor: "pointer",
                        fontSize: 11,
                      }}
                    >
                      حذف
                    </button>
                  </form>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
