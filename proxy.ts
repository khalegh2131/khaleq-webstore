import { NextResponse, type NextRequest } from "next/server";

const LOCALES = new Set(["fa", "en", "ar"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1] ?? "";
  const headers = new Headers(request.headers);
  headers.set("x-locale", LOCALES.has(first) ? first : "fa");
  headers.set("x-path", pathname);

  const isSystemPath = first === "admin" || first === "api";

  if (!LOCALES.has(first) && !isSystemPath) {
    const url = request.nextUrl.clone();
    url.pathname = `/fa${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
