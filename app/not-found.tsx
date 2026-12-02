import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="notfound">
        <div>
          <h1 className="mono">404 / NO PART</h1>
          <p>
            صفحه پیدا نشد. نشانی تغییر کرده یا کالا از کاتالوگ حذف شده است.
            <br />
            This page could not be found.
          </p>
          <Link href="/fa/catalog" className="btn btn-primary">
            بازگشت به کاتالوگ
          </Link>
        </div>
      </div>
    </div>
  );
}
