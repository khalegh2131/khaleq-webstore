import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { adminLoginAction } from "@/app/actions";
import { BrandMark } from "@/components/Icons";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  if (await isAdmin()) redirect("/admin");

  const query = await searchParams;
  const hasError = query.error === "1";

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <div className="brand" style={{ marginBottom: 18 }}>
          <span className="brand-mark">
            <BrandMark size={28} />
          </span>
          <span className="brand-text">
            <strong>khaleq</strong>
            <small className="mono">ADMIN</small>
          </span>
        </div>

        <h1>ورود به پنل مدیریت</h1>
        <p>دسترسی مخصوص کارکنان khaleq است.</p>

        {hasError ? <div className="alert">رمز عبور نادرست است.</div> : null}

        <form action={adminLoginAction}>
          <div className="field">
            <label htmlFor="password">رمز عبور</label>
            <input
              id="password"
              name="password"
              type="password"
              className="input"
              required
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 8 }}>
            ورود
          </button>
        </form>

        <p style={{ marginTop: 16, fontSize: 10.5, color: "var(--ink-3)" }}>
          رمز پیش‌فرض: <span className="mono">khaleq</span> — با متغیر محیطی ADMIN_PASSWORD تغییر می‌کند.
        </p>
      </div>
    </div>
  );
}
