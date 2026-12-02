import Link from "next/link";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { isAdmin } from "@/lib/auth";
import { adminLogoutAction } from "@/app/actions";
import { BrandMark } from "@/components/Icons";

export const dynamic = "force-dynamic";

const NAV = [
  { href: "/admin", label: "داشبورد" },
  { href: "/admin/products", label: "محصولات" },
  { href: "/admin/orders", label: "سفارش‌ها" },
  { href: "/admin/quotes", label: "استعلام‌ها" },
  { href: "/admin/articles", label: "مقالات" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");

  const store = await headers();
  const path = store.get("x-path") ?? "/admin";

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Link href="/admin" className="brand">
          <span className="brand-mark">
            <BrandMark size={26} />
          </span>
          <span className="brand-text">
            <strong>khaleq</strong>
            <small className="mono">ADMIN</small>
          </span>
        </Link>

        <nav className="admin-nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={path === item.href ? "is-active" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/fa" target="_blank">
            مشاهده سایت
          </Link>
        </nav>

        <div className="admin-side-foot">
          <form action={adminLogoutAction}>
            <button type="submit">خروج از حساب</button>
          </form>
        </div>
      </aside>

      <main className="admin-main">{children}</main>
    </div>
  );
}
