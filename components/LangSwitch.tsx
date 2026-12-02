import Link from "next/link";
import { headers } from "next/headers";
import { LOCALES, LOCALE_LABEL, type Locale } from "@/lib/i18n";

export async function LangSwitch({ locale }: { locale: Locale }) {
  const store = await headers();
  const pathname = store.get("x-path") ?? `/${locale}`;
  const rest = pathname.replace(/^\/(fa|en|ar)/, "") || "";

  return (
    <div className="lang-switch" aria-label="Language">
      {LOCALES.map((item) => (
        <Link
          key={item}
          href={`/${item}${rest}`}
          className={item === locale ? "lang is-active" : "lang"}
          hrefLang={item}
        >
          {item.toUpperCase()}
          <span className="sr-only">{LOCALE_LABEL[item]}</span>
        </Link>
      ))}
    </div>
  );
}
