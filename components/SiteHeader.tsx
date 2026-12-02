import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { CategoryRow } from "@/lib/store";
import { CONTACT } from "@/lib/contact";
import { BrandMark, CartIcon, PhoneIcon, SearchIcon } from "./Icons";
import { LangSwitch } from "./LangSwitch";

type Props = {
  locale: Locale;
  categories: CategoryRow[];
  cartCount: number;
};

export async function SiteHeader({ locale, categories, cartCount }: Props) {
  const dict = t(locale);

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span className="topbar-item">
            <PhoneIcon size={14} />
            <a href={`tel:${CONTACT.phone}`} className="mono">
              {CONTACT.phoneDisplay}
            </a>
            <span className="topbar-sep" />
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
              {dict.whatsapp}
            </a>
            <span className="topbar-sep" />
            <a
              href={CONTACT.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="mono"
            >
              {CONTACT.telegramHandle}
            </a>
            <span className="topbar-hours">{dict.phoneLabel}</span>
          </span>
          <span className="topbar-item">
            <Link href={`/${locale}/quote`}>{dict.nav.quote}</Link>
            <span className="topbar-sep" />
            <Link href={`/${locale}/blog`}>{dict.nav.blog}</Link>
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap header-main">
          <Link href={`/${locale}`} className="brand">
            <span className="brand-mark">
              <BrandMark size={34} />
            </span>
            <span className="brand-text">
              <strong>{dict.brand}</strong>
              <small>{dict.tagline}</small>
            </span>
          </Link>

          <form className="search" action={`/${locale}/search`} role="search">
            <label className="sr-only" htmlFor="site-search">
              {dict.searchLabel}
            </label>
            <input
              id="site-search"
              type="search"
              name="q"
              placeholder={dict.searchPlaceholder}
              autoComplete="off"
            />
            <button type="submit" aria-label={dict.searchCta}>
              <SearchIcon />
            </button>
          </form>

          <div className="header-actions">
            <LangSwitch locale={locale} />
            <Link href={`/${locale}/cart`} className="cart-link">
              <CartIcon />
              <span className="cart-label">{dict.cart.title}</span>
              {cartCount > 0 ? <span className="cart-count mono">{cartCount}</span> : null}
            </Link>
          </div>
        </div>

        <nav className="catnav" aria-label={dict.catalog.title}>
          <div className="wrap catnav-inner">
            <Link href={`/${locale}/catalog`} className="catnav-all">
              {dict.catalog.all}
            </Link>
            {categories.map((category) => (
              <Link key={category.slug} href={`/${locale}/c/${category.slug}`}>
                {category.name}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
