import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

type Crumb = { name: string; href?: string };

export function Breadcrumbs({ items, locale }: { items: Crumb[]; locale: Locale }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href={`/${locale}`}>{t(locale).common.home}</Link>
      {items.map((item) => (
        <span key={item.name} className="crumb">
          <span className="crumb-sep">/</span>
          {item.href ? <Link href={item.href}>{item.name}</Link> : <span>{item.name}</span>}
        </span>
      ))}
    </nav>
  );
}
