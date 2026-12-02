import type { Metadata } from "next";
import { headers } from "next/headers";
import { LOCALES, LOCALE_TAG, type Locale } from "./i18n";
import { CONTACT } from "./contact";

export async function siteBase(): Promise<string> {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, "");
  try {
    const store = await headers();
    const host = store.get("host") ?? "localhost:3000";
    const proto = host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https";
    return `${proto}://${host}`;
  } catch {
    return "http://localhost:3000";
  }
}

export async function buildMetadata(options: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  noindex?: boolean;
  absolute?: boolean;
}): Promise<Metadata> {
  const base = await siteBase();
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[LOCALE_TAG[locale]] = `${base}/${locale}${options.path}`;
  }
  languages["x-default"] = `${base}/en${options.path}`;

  return {
    metadataBase: new URL(base),
    title: options.absolute ? { absolute: options.title } : options.title,
    description: options.description,
    alternates: {
      canonical: `${base}/${options.locale}${options.path}`,
      languages,
    },
    robots: options.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title: options.title,
      description: options.description,
      url: `${base}/${options.locale}${options.path}`,
      siteName: "Khaleq",
      locale: LOCALE_TAG[options.locale],
      type: options.type ?? "website",
    },
  };
}

export function productJsonLd(options: {
  name: string;
  sku: string;
  description: string;
  brand: string | null;
  price: number;
  inStock: boolean;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: options.name,
    sku: options.sku,
    mpn: options.sku,
    description: options.description,
    ...(options.brand ? { brand: { "@type": "Brand", name: options.brand } } : {}),
    ...(options.image ? { image: [options.image] } : {}),
    offers: {
      "@type": "Offer",
      url: options.url,
      priceCurrency: "IRR",
      price: options.price > 0 ? options.price * 10 : undefined,
      availability: options.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function organisationJsonLd(base: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Khaleq",
    url: base,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    sameAs: [CONTACT.whatsapp, CONTACT.telegram],
    address: {
      "@type": "PostalAddress",
      addressCountry: "IR",
      addressLocality: "Tehran",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT.phone,
        email: CONTACT.email,
        contactType: "sales",
        areaServed: "IR",
        availableLanguage: ["fa", "en", "ar"],
      },
    ],
  };
}

export function articleJsonLd(options: {
  title: string;
  description: string;
  url: string;
  published: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: options.title,
    description: options.description,
    datePublished: options.published,
    author: { "@type": "Organization", name: options.author || "Khaleq" },
    publisher: { "@type": "Organization", name: "Khaleq" },
    mainEntityOfPage: options.url,
  };
}
