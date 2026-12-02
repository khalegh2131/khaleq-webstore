import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";
import type { CategoryRow } from "@/lib/store";
import { BrandMark, MailIcon, PhoneIcon, TelegramIcon, WhatsAppIcon } from "./Icons";
import { CONTACT } from "@/lib/contact";

type Props = { locale: Locale; categories: CategoryRow[] };

export function SiteFooter({ locale, categories }: Props) {
  const dict = t(locale);

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="brand brand-footer">
            <span className="brand-mark">
              <BrandMark size={30} />
            </span>
            <span className="brand-text">
              <strong>{dict.brand}</strong>
              <small>{dict.tagline}</small>
            </span>
          </div>
          <p className="footer-about">{dict.footer.about}</p>
          <address className="footer-contact">
            <span>{dict.footer.address}</span>
            <a href={`tel:${CONTACT.phone}`}>
              <PhoneIcon size={14} /> <span className="mono">{CONTACT.phoneDisplay}</span>
            </a>
            <a href={`mailto:${CONTACT.email}`}>
              <MailIcon size={14} /> {CONTACT.email}
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={14} /> {dict.whatsapp}
            </a>
            <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer">
              <TelegramIcon size={14} /> <span className="mono">{CONTACT.telegramHandle}</span>
            </a>
          </address>
        </div>

        <nav className="footer-col" aria-label={dict.footer.colShop}>
          <h2>{dict.footer.colShop}</h2>
          {categories.slice(0, 5).map((category) => (
            <Link key={category.slug} href={`/${locale}/c/${category.slug}`}>
              {category.name}
            </Link>
          ))}
          <Link href={`/${locale}/catalog`}>{dict.catalog.all}</Link>
        </nav>

        <nav className="footer-col" aria-label={dict.footer.colCompany}>
          <h2>{dict.footer.colCompany}</h2>
          <Link href={`/${locale}/about`}>{dict.nav.about}</Link>
          <Link href={`/${locale}/blog`}>{dict.nav.blog}</Link>
          <Link href={`/${locale}/contact`}>{dict.nav.contact}</Link>
          <Link href={`/${locale}/quote`}>{dict.nav.quote}</Link>
        </nav>

        <nav className="footer-col" aria-label={dict.footer.colHelp}>
          <h2>{dict.footer.colHelp}</h2>
          <Link href={`/${locale}/faq`}>{dict.footer.faq}</Link>
          <Link href={`/${locale}/shipping`}>{dict.footer.shippingPage}</Link>
          <Link href={`/${locale}/terms`}>{dict.footer.legal}</Link>
          <Link href={`/${locale}/privacy`}>{dict.footer.privacy}</Link>
        </nav>

        <div className="footer-news">
          <h2>{dict.footer.newsletter}</h2>
          <p>{dict.footer.newsletterLead}</p>
          <form action="/api/newsletter" method="post" className="newsletter-form">
            <input type="hidden" name="locale" value={locale} />
            <input
              type="email"
              name="email"
              required
              placeholder={dict.footer.emailPlaceholder}
              aria-label={dict.footer.emailPlaceholder}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              {dict.footer.subscribe}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} {dict.brand} — {dict.footer.rights}
          </span>
          <span className="mono footer-coords">{CONTACT.telegramHandle}</span>
        </div>
      </div>
    </footer>
  );
}
