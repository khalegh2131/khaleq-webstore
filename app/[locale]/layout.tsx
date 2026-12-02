import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getCategories } from "@/lib/store";
import { getCartCount } from "@/lib/cart";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const [categories, cartCount] = await Promise.all([getCategories(locale), getCartCount()]);

  return (
    <>
      <SiteHeader locale={locale} categories={categories} cartCount={cartCount} />
      <main>{children}</main>
      <SiteFooter locale={locale} categories={categories} />
    </>
  );
}
