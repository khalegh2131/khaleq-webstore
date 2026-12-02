import type { Metadata } from "next";
import { headers } from "next/headers";
import { LOCALE_DIR, localeFrom } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "khaleq | تأمین قطعات و تجهیزات صنعتی",
    template: "%s | khaleq",
  },
  description:
    "کاتالوگ فنی بلبرینگ، پیچ و مهره، شیرآلات، الکتروموتور، سنسور و ابزار برش با موجودی واقعی و استعلام قیمت.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const store = await headers();
  const locale = localeFrom(store.get("x-locale") ?? "fa");

  return (
    <html lang={locale} dir={LOCALE_DIR[locale]}>
      <body>{children}</body>
    </html>
  );
}
