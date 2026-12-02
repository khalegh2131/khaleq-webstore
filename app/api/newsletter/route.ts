import { NextResponse, type NextRequest } from "next/server";
import { run } from "@/lib/db";
import { isLocale } from "@/lib/i18n";

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const rawLocale = String(form.get("locale") ?? "fa");
  const locale = isLocale(rawLocale) ? rawLocale : "fa";

  if (email && email.includes("@")) {
    await run("INSERT OR IGNORE INTO newsletter (email, locale, created_at) VALUES (?, ?, ?)", [
      email,
      locale,
      new Date().toISOString(),
    ]);
  }

  return NextResponse.redirect(new URL(`/${locale}?subscribed=1`, request.url), 303);
}
